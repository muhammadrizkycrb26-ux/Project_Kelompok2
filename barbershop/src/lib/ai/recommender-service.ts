// Layanan rekomendasi Corte Barbershop (K5).
//
// Jalur TFLite (on-device) hanya aktif di DEVELOPMENT BUILD. react-native-fast-tflite
// adalah modul native dan TIDAK ada di Expo Go / web — di sana otomatis dipakai
// fallback "Terpopuler" (JS murni) dengan label jujur, bukan "model TFLite".
import { Asset } from 'expo-asset';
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

const isExpoGo =
  Constants.executionEnvironment === ExecutionEnvironment.StoreClient ||
  (Constants as any).appOwnership === "expo";

// Hasil latih k5_recommender, disalin ke assets/ai/ dengan nama recommender_* supaya
// tidak bentrok dengan model forecasting (model.tflite / metrics.json).
// Path: naik 3 tingkat dari src/lib/ai/ ke root proyek.
let peta: PetaModel | null = null;
let metrik: KartuMetrik | null = null;
let galatBerkas: string | null = null;
try {
  const metrikJson = require("../../../assets/ai/recommender_metrics.json");
  const petaBaru = bacaPeta(require("../../../assets/ai/recommender_mapping.json"));
  if (!petaBaru) {
    galatBerkas = "recommender_mapping.json tidak valid — jalankan export_mapping.py.";
  } else {
    galatBerkas = validasiPasangan(petaBaru, metrikJson);
    if (!galatBerkas) {
      peta = petaBaru;
      metrik = bacaMetrik(metrikJson);
    }
  }
} catch {
  galatBerkas = "recommender_metrics.json / recommender_mapping.json belum ada di assets/ai/.";
}

export type JenisItem = "produk" | "layanan";
export type SumberRekom = "tflite" | "populer";

export interface Kandidat {
  nama: string;
  jenis: JenisItem;
}
export interface ItemRekom extends Kandidat {
  slug: string;
}
export interface HasilRekom {
  hasil: ItemRekom[];
  sumber: SumberRekom;
  catatan: string; // ditampilkan apa adanya di UI
  precision: number | null; // Precision@5 data uji (metrics.json)
  recall: number | null; // Recall@5 data uji (metrics.json)
}

let model: any = null;
let modelGagal: string | null = null;

export const isRekomTfliteAktif = () => model !== null;

export async function muatModelRekom(): Promise<any | null> {
  if (model) return model;
  if (modelGagal || !peta) return null;
  if (Platform.OS === "web") {
    modelGagal = "TFLite tidak didukung di web";
    return null;
  }
  if (isExpoGo) {
    modelGagal = "TFLite tidak didukung di Expo Go (gunakan development build)";
    return null;
  }
  try {
    const { loadTensorflowModel } = require("react-native-fast-tflite");
    
    // PERBAIKAN: Gunakan Asset.fromModule untuk mendapatkan local URI file TFLite
    const modelAsset = Asset.fromModule(require("../../../assets/ai/recommender.tflite"));
    await modelAsset.downloadAsync();
    const modelUri = modelAsset.localUri || modelAsset.uri;

    model = await loadTensorflowModel(modelUri, []);
    
    const ins = model.inputs;
    if (!Array.isArray(ins) || ins.length !== 2 || ins.some((t: any) => t.dataType !== "int32")) {
      throw new Error(`Input model harus 2 tensor int32 (user, item); dapat: ${JSON.stringify(ins)}`);
    }
    return model;
  } catch (e: any) {
    model = null;
    modelGagal = e?.message ?? "Gagal memuat model rekomendasi";
    console.warn("[recommender] model TFLite gagal dimuat:", modelGagal);
    return null;
  }
}

// md5 hex huruf kecil — sama dengan md5(user_id::text) di export_data.sql
const cacheHash = new Map<string, string>();
async function hashUser(userId: string): Promise<string> {
  const ada = cacheHash.get(userId);
  if (ada) return ada;
  const h = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.MD5, userId);
  cacheHash.set(userId, h);
  return h;
}

/**
 * Tangga fallback (selalu berlabel):
 *  akun ada di data latih + model termuat -> TFLite (skor = dot(user, item), tiap item)
 *  akun tidak ada di data latih (cold-start) -> Terpopuler
 *  model gagal dimuat                         -> Terpopuler
 * Hanya item yang ADA di katalog dan BELUM dicoba pelanggan yang direkomendasikan.
 * Item katalog baru yang belum ada di data latih tidak bisa dinilai model (latih ulang).
 */
export async function buatRekomendasi(
  userId: string | null,
  riwayat: string[],
  katalog: Kandidat[],
  k = 5,
): Promise<HasilRekom> {
  if (!peta) throw new Error(galatBerkas ?? "Model rekomendasi belum siap — selesaikan latih K5 dulu.");

  const slugRiwayat = new Set(riwayat.map(keSlug));
  const infoKatalog = new Map(katalog.map((c) => [keSlug(c.nama), c]));
  const tersedia = new Set(infoKatalog.keys());

  let skor: ArrayLike<number> | null = null;
  let sumber: SumberRekom = "populer";
  let catatan = "Terpopuler — akunmu belum ada di data latih model (cold-start)";

  let idxUser: number | undefined;
  try {
    idxUser = userId ? peta.indeksUser.get(await hashUser(userId)) : undefined;
  } catch {
    idxUser = undefined;
  }

  if (idxUser !== undefined) {
    const m = await muatModelRekom();
    if (m) {
      const s = new Float64Array(peta.items.length).fill(-Infinity);
      for (let i = 0; i < peta.items.length; i++) {
        if (slugRiwayat.has(peta.items[i]) || !tersedia.has(peta.items[i])) continue;
        const keluar = await m.run(susunInput(peta.inputOrder, idxUser, i));
        s[i] = new Float32Array(keluar[0])[0];
      }
      skor = s;
      sumber = "tflite";
      catatan = "Rekomendasi model TFLite (on-device) dari pola pelanggan serupa";
    } else {
      catatan = "Terpopuler — model TFLite tidak termuat di perangkat ini";
    }
  }
  if (!skor) skor = peta.items.map((s) => peta!.popularity[s] ?? 0);

  const top = urutkanTopK(skor, peta.items, slugRiwayat, tersedia, k);
  return {
    hasil: top.map((t) => ({ ...infoKatalog.get(t.slug)!, slug: t.slug })),
    sumber,
    catatan,
    precision: metrik?.precision ?? null,
    recall: metrik?.recall ?? null,
  };
}