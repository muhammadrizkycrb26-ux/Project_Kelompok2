// Inti rekomendasi Corte Barbershop (fungsi murni, tanpa React Native/Supabase).
// Sepasang dengan k5_recommender/train.py (dosen) + export_mapping.py:
//   model = embedding user (16) + embedding item (16) -> dot -> sigmoid.
//   Input model = INDEKS user dan INDEKS item (int32), bukan id teks.
//   Indeks = posisi di mapping.json -> "users" / "items" (hasil sorted(), sama dengan train.py).

export function keSlug(nama: string): string {
  // Sama dengan slug item_id di data.csv / export_data.sql: huruf kecil,
  // rangkaian karakter selain a-z/0-9 -> satu "_", buang "_" di ujung.
  return nama
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

export type NamaInput = "user" | "item";

export interface PetaModel {
  items: string[];
  users: string[]; // user_id di data latih (sudah di-hash md5)
  indeksUser: Map<string, number>;
  popularity: Record<string, number>;
  inputOrder: NamaInput[]; // urutan input di FILE TFLITE
}

export interface KartuMetrik {
  precision: number | null;
  recall: number | null;
  nTestUsers: number | null;
  dataSource: string | null;
}

/** Baca recommender_mapping.json; null bila bentuknya tidak sesuai. */
export function bacaPeta(json: any): PetaModel | null {
  const { items, users, popularity, input_order: order } = json ?? {};
  const semuaString = (a: unknown) => Array.isArray(a) && a.length > 0 && a.every((x) => typeof x === "string");
  if (!semuaString(items) || !semuaString(users)) return null;
  if (!Array.isArray(order) || order.length !== 2 || !order.includes("user") || !order.includes("item")) return null;
  return {
    items,
    users,
    indeksUser: new Map<string, number>(users.map((u: string, i: number) => [u, i])),
    popularity: popularity ?? {},
    inputOrder: order,
  };
}

export function bacaMetrik(json: any): KartuMetrik | null {
  if (!json || typeof json !== "object") return null;
  const num = (v: unknown) => (typeof v === "number" ? v : null);
  return {
    precision: num(json["precision@5"]),
    recall: num(json["recall@5"]),
    nTestUsers: num(json["n_test_users"]),
    dataSource: typeof json.data_source === "string" ? json.data_source : null,
  };
}

/** Mapping harus sepasang dengan model (jumlah user/item sama dengan metrics.json). */
export function validasiPasangan(peta: PetaModel, metrikJson: any): string | null {
  if (metrikJson?.n_users !== peta.users.length || metrikJson?.n_items !== peta.items.length) {
    return (
      `recommender_mapping.json (user=${peta.users.length}, item=${peta.items.length}) tidak sepasang dengan ` +
      `recommender_metrics.json (user=${metrikJson?.n_users}, item=${metrikJson?.n_items}). ` +
      "Jalankan ulang export_mapping.py dengan data.csv yang sama dengan train.py."
    );
  }
  return null;
}

/**
 * Susun buffer input sesuai URUTAN DI FILE TFLITE.
 * Converter TFLite mengubah urutan input (mis. 'item' dulu, baru 'user'); salah urutan
 * tidak error — hasilnya diam-diam salah.
 */
export function susunInput(order: NamaInput[], indeksUser: number, indeksItem: number): ArrayBuffer[] {
  return order.map((nama) => new Int32Array([nama === "user" ? indeksUser : indeksItem]).buffer as ArrayBuffer);
}

/** Top-K skor tertinggi di antara item yang ada di katalog dan belum dicoba. */
export function urutkanTopK(
  skor: ArrayLike<number>,
  items: string[],
  sudahDicoba: Set<string>,
  tersedia: Set<string>,
  k: number,
): { slug: string; skor: number }[] {
  const kandidat: { slug: string; skor: number; i: number }[] = [];
  for (let i = 0; i < items.length; i++) {
    const s = items[i];
    if (sudahDicoba.has(s) || !tersedia.has(s) || !Number.isFinite(skor[i])) continue;
    kandidat.push({ slug: s, skor: skor[i], i });
  }
  kandidat.sort((a, b) => b.skor - a.skor || a.i - b.i); // skor sama -> urutan indeks (stabil)
  return kandidat.slice(0, k).map(({ slug, skor }) => ({ slug, skor }));
}
