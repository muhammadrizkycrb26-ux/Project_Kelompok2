// Layanan rekomendasi Corte Barbershop (K5).
//
// Sistem menggunakan:
// 1. Collaborative Filtering melalui TFLite.
// 2. Popularity-Based Recommendation sebagai fallback.
// 3. Rekomendasi campuran untuk item yang belum dikenal model.
//
// TFLite hanya berjalan pada development build.
// Expo Go dan web menggunakan fallback JavaScript.

import * as Crypto from "expo-crypto";
import Constants, { ExecutionEnvironment } from "expo-constants";
import { Platform } from "react-native";

import {
  bacaMetrik,
  bacaPeta,
  keSlug,
  susunInput,
  urutkanTopK,
  validasiPasangan,
  type KartuMetrik,
  type PetaModel,
} from "./recommender-core";

// ======================================================
// 1. KONFIGURASI ENVIRONMENT
// ======================================================

const isExpoGo =
  Constants.executionEnvironment === ExecutionEnvironment.StoreClient ||
  (Constants as any).appOwnership === "expo";

// ======================================================
// 2. MEMBACA MAPPING DAN METRICS MODEL
// ======================================================

let peta: PetaModel | null = null;
let metrik: KartuMetrik | null = null;
let galatBerkas: string | null = null;

try {
  const metrikJson = require(
    "../../../assets/ai/recommender_metrics.json"
  );

  const petaBaru = bacaPeta(
    require("../../../assets/ai/recommender_mapping.json")
  );

  if (!petaBaru) {
    galatBerkas =
      "recommender_mapping.json tidak valid.";
  } else {
    galatBerkas = validasiPasangan(
      petaBaru,
      metrikJson
    );

    if (!galatBerkas) {
      peta = petaBaru;
      metrik = bacaMetrik(metrikJson);
    }
  }
} catch (e: any) {
  galatBerkas =
    "Aset mapping atau metrics AI belum tersedia di assets/ai.";

  console.warn(
    "[recommender] Gagal membaca aset AI:",
    e?.message ?? e
  );
}

// ======================================================
// 3. TYPE DAN INTERFACE
// ======================================================

export type JenisItem = "produk" | "layanan";

export type SumberRekom =
  | "tflite"
  | "populer"
  | "campuran";

export interface Kandidat {
  nama: string;
  jenis: JenisItem;

  // Penanda populer dari katalog Supabase.
  // Saat ini terutama digunakan untuk produk.
  popular?: boolean;
}

export interface ItemRekom extends Kandidat {
  slug: string;
}

export interface HasilRekom {
  hasil: ItemRekom[];
  sumber: SumberRekom;
  catatan: string;
  precision: number | null;
  recall: number | null;
}

// ======================================================
// 4. STATE MODEL TFLITE
// ======================================================

let model: any = null;

let modelGagal: string | null = null;

// Mencegah pemuatan model secara bersamaan.
let modelPromise: Promise<any | null> | null = null;

// Memeriksa apakah TFLite aktif.
export const isRekomTfliteAktif = () => model !== null;

// ======================================================
// 5. MEMUAT MODEL TFLITE
// ======================================================

export async function muatModelRekom(): Promise<any | null> {

  if (model) {
    return model;
  }

  if (!peta) {
    modelGagal =
      galatBerkas ?? "Mapping rekomendasi belum tersedia.";

    return null;
  }

  if (Platform.OS === "web") {
    modelGagal = "TFLite tidak didukung di web.";
    return null;
  }

  if (isExpoGo) {
    modelGagal =
      "TFLite tidak didukung di Expo Go. Gunakan development build.";

    return null;
  }

  // Jika loading sedang berjalan, gunakan Promise yang sama.
  if (modelPromise) {
    return modelPromise;
  }

  const proses = (async () => {
    try {
      const { loadTensorflowModel } = require(
        "react-native-fast-tflite"
      );

      const modelBaru = await loadTensorflowModel(
        require("../../../assets/ai/recommender.tflite"),
        []
      );

      // Validasi input model.
      const ins = modelBaru.inputs;

      if (
        !Array.isArray(ins) ||
        ins.length !== 2 ||
        ins.some(
          (t: any) => t.dataType !== "int32"
        )
      ) {
        throw new Error(
          `Input model harus terdiri dari 2 tensor int32. Ditemukan: ${JSON.stringify(ins)}`
        );
      }

      model = modelBaru;
      modelGagal = null;

      console.log(
        "[recommender] Model TFLite berhasil dimuat."
      );

      return modelBaru;

    } catch (e: any) {

      model = null;

      modelGagal =
        e?.message ?? "Gagal memuat model rekomendasi.";

      console.warn(
        "[recommender] Model TFLite gagal dimuat:",
        modelGagal
      );

      return null;
    }
  })();

  modelPromise = proses;

  try {
    return await proses;
  } finally {
    if (modelPromise === proses) {
      modelPromise = null;
    }
  }
}

// ======================================================
// 6. HASH ID PENGGUNA
// ======================================================

// MD5 harus sama dengan md5(user_id::text)
// pada export_data.sql.

const cacheHash = new Map<string, string>();

async function hashUser(userId: string): Promise<string> {

  const ada = cacheHash.get(userId);

  if (ada) {
    return ada;
  }

  const h = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.MD5,
    userId
  );

  cacheHash.set(userId, h);

  return h;
}

// ======================================================
// 7. FALLBACK REKOMENDASI KATALOG
// ======================================================

/**
 * Mengurutkan katalog berdasarkan:
 *
 * 1. Item yang ditandai populer.
 * 2. Urutan katalog untuk item lainnya.
 *
 * Item yang sudah pernah dicoba tidak dimasukkan.
 */

function urutkanFallback(
  katalog: Kandidat[],
  slugRiwayat: Set<string>
): ItemRekom[] {

  const kandidat: {
    item: Kandidat;
    slug: string;
    index: number;
  }[] = [];

  const sudahDitambahkan = new Set<string>();

  katalog.forEach((item, index) => {

    const slug = keSlug(item.nama);

    if (
      !slug ||
      slugRiwayat.has(slug) ||
      sudahDitambahkan.has(slug)
    ) {
      return;
    }

    sudahDitambahkan.add(slug);

    kandidat.push({
      item,
      slug,
      index,
    });
  });

  kandidat.sort((a, b) => {

    const populerA = a.item.popular ? 1 : 0;
    const populerB = b.item.popular ? 1 : 0;

    return (
      populerB - populerA ||
      a.index - b.index
    );
  });

  return kandidat.map(({ item, slug }) => ({
    ...item,
    slug,
  }));
}

// ======================================================
// 8. MEMBUAT HASIL FALLBACK
// ======================================================

function buatHasilFallback(
  katalog: Kandidat[],
  slugRiwayat: Set<string>,
  k: number,
  catatan: string
): HasilRekom {

  return {
    hasil: urutkanFallback(
      katalog,
      slugRiwayat
    ).slice(0, k),

    sumber: "populer",

    catatan,

    // Metrik model tidak ditampilkan sebagai
    // kualitas hasil fallback.
    precision: null,
    recall: null,
  };
}

// ======================================================
// 9. MEMBUAT REKOMENDASI
// ======================================================

/**
 * Tangga rekomendasi:
 *
 * 1. Pengguna dikenal model:
 *    -> Inferensi TFLite.
 *
 * 2. Item katalog belum dikenal model:
 *    -> Fallback katalog untuk mengisi rekomendasi.
 *
 * 3. Pengguna tidak dikenal:
 *    -> Fallback katalog.
 *
 * 4. Model gagal dimuat:
 *    -> Fallback katalog.
 *
 * 5. Inferensi gagal:
 *    -> Fallback katalog.
 *
 * Semua item harus tersedia dalam katalog
 * dan belum pernah dicoba pelanggan.
 */

export async function buatRekomendasi(
  userId: string | null,
  riwayat: string[],
  katalog: Kandidat[],
  k = 5
): Promise<HasilRekom> {

  // Validasi jumlah rekomendasi.
  if (!Number.isInteger(k) || k <= 0) {
    return {
      hasil: [],
      sumber: "populer",
      catatan: "Jumlah rekomendasi tidak valid.",
      precision: null,
      recall: null,
    };
  }

  // ====================================================
  // A. MENYIAPKAN DATA KATALOG
  // ====================================================

  const slugRiwayat = new Set(
    riwayat.map(keSlug)
  );

  const infoKatalog = new Map<string, Kandidat>();

  katalog.forEach((item) => {
    const slug = keSlug(item.nama);

    if (slug && !infoKatalog.has(slug)) {
      infoKatalog.set(slug, item);
    }
  });

  const tersedia = new Set(
    infoKatalog.keys()
  );

  // ====================================================
  // B. VALIDASI MAPPING
  // ====================================================

  // Mapping tidak tersedia bukan berarti seluruh
  // fitur rekomendasi harus berhenti.

  if (!peta) {
    return buatHasilFallback(
      katalog,
      slugRiwayat,
      k,
      `Rekomendasi katalog — ${galatBerkas ?? "Mapping AI tidak tersedia"}.`
    );
  }

  // ====================================================
  // C. MENCARI INDEKS PENGGUNA
  // ====================================================

  let idxUser: number | undefined;

  try {

    idxUser = userId
      ? peta.indeksUser.get(
          await hashUser(userId)
        )
      : undefined;

  } catch (e: any) {

    console.warn(
      "[recommender] Gagal memproses hash pengguna:",
      e?.message ?? e
    );

    idxUser = undefined;
  }

  // Pengguna tidak tersedia dalam data latih.
  if (idxUser === undefined) {

    return buatHasilFallback(
      katalog,
      slugRiwayat,
      k,
      "Rekomendasi katalog — akun belum tersedia dalam data latih model (cold-start)."
    );
  }

  // ====================================================
  // D. MEMUAT MODEL
  // ====================================================

  const modelAktif = await muatModelRekom();

  if (!modelAktif) {

    return buatHasilFallback(
      katalog,
      slugRiwayat,
      k,
      `Rekomendasi katalog — ${modelGagal ?? "Model TFLite tidak termuat"}.`
    );
  }

  // ====================================================
  // E. MENJALANKAN INFERENSI TFLITE
  // ====================================================

  const skor = new Float64Array(
    peta.items.length
  ).fill(-Infinity);

  try {

    for (
      let i = 0;
      i < peta.items.length;
      i++
    ) {

      const slug = peta.items[i];

      // Lewati item yang sudah pernah dicoba.
      if (slugRiwayat.has(slug)) {
        continue;
      }

      // Lewati item yang tidak tersedia.
      if (!tersedia.has(slug)) {
        continue;
      }

      // Menyusun input sesuai urutan tensor.
      const input = susunInput(
        peta.inputOrder,
        idxUser,
        i
      );

      // Menjalankan model.
      const keluar = await modelAktif.run(input);

      const buffer = keluar?.[0];

      // Memastikan output berupa ArrayBuffer
      // dengan minimal satu nilai float32.
      if (
        !(buffer instanceof ArrayBuffer) ||
        buffer.byteLength < Float32Array.BYTES_PER_ELEMENT
      ) {
        throw new Error(
          "Output TFLite tidak valid."
        );
      }

      const nilai = new Float32Array(buffer)[0];

      if (!Number.isFinite(nilai)) {
        throw new Error(
          "Skor prediksi TFLite tidak valid."
        );
      }

      skor[i] = nilai;
    }

  } catch (e: any) {

    console.warn(
      "[recommender] Inferensi TFLite gagal:",
      e?.message ?? e
    );

    model = null;

    modelGagal =
      e?.message ?? "Inferensi TFLite gagal.";

    return buatHasilFallback(
      katalog,
      slugRiwayat,
      k,
      "Rekomendasi katalog — inferensi TFLite gagal; menggunakan fallback."
    );
  }

  // ====================================================
  // F. MENGAMBIL TOP-K DARI TFLITE
  // ====================================================

  const topModel = urutkanTopK(
    skor,
    peta.items,
    slugRiwayat,
    tersedia,
    k
  ).map((item) => ({
    ...infoKatalog.get(item.slug)!,
    slug: item.slug,
  }));

  // Jika tidak ada item yang dapat dinilai model,
  // gunakan seluruh katalog sebagai fallback.
  if (topModel.length === 0) {

    return buatHasilFallback(
      katalog,
      slugRiwayat,
      k,
      "Rekomendasi katalog — tidak ada item model yang tersedia dan belum dicoba."
    );
  }

  // ====================================================
  // G. MENAMBAHKAN ITEM DI LUAR MODEL
  // ====================================================

  const itemDalamModel = new Set(
    peta.items
  );

  const sisaSlot = Math.max(
    0,
    k - topModel.length
  );

  const tambahan = urutkanFallback(
    katalog,
    slugRiwayat
  )
    .filter(
      (item) => !itemDalamModel.has(item.slug)
    )
    .slice(0, sisaSlot);

  // ====================================================
  // H. MENGGABUNGKAN HASIL
  // ====================================================

  const hasil = [
    ...topModel,
    ...tambahan,
  ];

  const menggunakanFallback =
    tambahan.length > 0;

  const sumber: SumberRekom =
    menggunakanFallback
      ? "campuran"
      : "tflite";

  let catatan: string;

  if (menggunakanFallback) {

    catatan =
      "Rekomendasi gabungan — skor TFLite untuk item yang dikenal model dan fallback katalog untuk item baru.";

  } else {

    catatan =
      "Rekomendasi model TFLite (on-device) berdasarkan pola pelanggan serupa.";
  }

  // ====================================================
  // I. HASIL AKHIR
  // ====================================================

  return {
    hasil: hasil.slice(0, k),

    sumber,

    catatan,

    // Metrik tidak ditampilkan untuk hasil campuran
    // karena tidak mewakili keseluruhan rekomendasi.
    precision: menggunakanFallback
      ? null
      : metrik?.precision ?? null,

    recall: menggunakanFallback
      ? null
      : metrik?.recall ?? null,
  };
}