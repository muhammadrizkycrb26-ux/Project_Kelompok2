// Inti rekomendasi Corte Barbershop.
// Fungsi murni tanpa React Native dan Supabase.

export function keSlug(nama: string): string {
  return nama
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

export type NamaInput = "user" | "item";

export interface PetaModel {
  items: string[];
  users: string[];
  indeksUser: Map<string, number>;
  popularity: Record<string, number>;
  inputOrder: NamaInput[];
  dataSource: string | null;
}

export interface KartuMetrik {
  precision: number | null;
  recall: number | null;
  nTestUsers: number | null;
  dataSource: string | null;
}

function isRecord(
  value: unknown,
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function isStringArray(
  value: unknown,
): value is string[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every(
      (item) =>
        typeof item === "string" &&
        item.trim().length > 0,
    )
  );
}

/**
 * Membaca dan memvalidasi mapping model.
 */
export function bacaPeta(json: unknown): PetaModel | null {
  if (!isRecord(json)) return null;

  const items = json.items;
  const users = json.users;
  const order = json.input_order;
  const popularity = json.popularity;

  if (!isStringArray(items) || !isStringArray(users)) {
    return null;
  }

  // Mencegah ID duplikat.
  if (
    new Set(items).size !== items.length ||
    new Set(users).size !== users.length
  ) {
    return null;
  }

  // Validasi urutan input TFLite.
  if (
    !Array.isArray(order) ||
    order.length !== 2 ||
    !order.includes("user") ||
    !order.includes("item")
  ) {
    return null;
  }

  // Validasi jumlah pada metadata mapping.
  if (
    json.n_users !== undefined &&
    json.n_users !== users.length
  ) {
    return null;
  }

  if (
    json.n_items !== undefined &&
    json.n_items !== items.length
  ) {
    return null;
  }

  // Validasi popularity.
  const popularitas: Record<string, number> = {};

  if (popularity !== undefined && popularity !== null) {
    if (!isRecord(popularity)) return null;

    for (const [slug, nilai] of Object.entries(popularity)) {
      if (
        !items.includes(slug) ||
        typeof nilai !== "number" ||
        !Number.isFinite(nilai) ||
        nilai < 0
      ) {
        return null;
      }

      popularitas[slug] = nilai;
    }
  }

  return {
    items,
    users,
    indeksUser: new Map(
      users.map((user, index) => [user, index]),
    ),
    popularity: popularitas,
    inputOrder: order as NamaInput[],
    dataSource:
      typeof json.data_source === "string"
        ? json.data_source
        : null,
  };
}

/**
 * Membaca dan memvalidasi metrics.json.
 */
export function bacaMetrik(
  json: unknown,
): KartuMetrik | null {
  if (!isRecord(json)) return null;

  const bacaRate = (nilai: unknown): number | null => {
    return (
      typeof nilai === "number" &&
      Number.isFinite(nilai) &&
      nilai >= 0 &&
      nilai <= 1
    )
      ? nilai
      : null;
  };

  const bacaJumlah = (nilai: unknown): number | null => {
    return (
      typeof nilai === "number" &&
      Number.isInteger(nilai) &&
      nilai >= 0
    )
      ? nilai
      : null;
  };

  return {
    precision: bacaRate(json["precision@5"]),
    recall: bacaRate(json["recall@5"]),
    nTestUsers: bacaJumlah(json["n_test_users"]),
    dataSource:
      typeof json.data_source === "string"
        ? json.data_source
        : null,
  };
}

/**
 * Memastikan mapping dan metrics berasal dari
 * konfigurasi dataset yang sama.
 */
export function validasiPasangan(
  peta: PetaModel,
  metrikJson: unknown,
): string | null {
  if (!isRecord(metrikJson)) {
    return "File recommender_metrics.json tidak valid.";
  }

  const nUsers = metrikJson.n_users;
  const nItems = metrikJson.n_items;

  if (
    !Number.isInteger(nUsers) ||
    !Number.isInteger(nItems) ||
    (nUsers as number) < 1 ||
    (nItems as number) < 1
  ) {
    return "Metadata jumlah pengguna atau item tidak valid.";
  }

  if (
    nUsers !== peta.users.length ||
    nItems !== peta.items.length
  ) {
    return (
      `Mapping tidak sepasang dengan metrics. ` +
      `Mapping: user=${peta.users.length}, item=${peta.items.length}. ` +
      `Metrics: user=${nUsers}, item=${nItems}.`
    );
  }

  const sumberMetrik =
    typeof metrikJson.data_source === "string"
      ? metrikJson.data_source
      : null;

  if (
    peta.dataSource &&
    sumberMetrik &&
    peta.dataSource !== sumberMetrik
  ) {
    return "Sumber dataset pada mapping dan metrics berbeda.";
  }

  return null;
}

/**
 * Menyusun input sesuai urutan tensor TFLite.
 */
export function susunInput(
  order: NamaInput[],
  indeksUser: number,
  indeksItem: number,
): ArrayBuffer[] {
  if (
    order.length !== 2 ||
    !order.includes("user") ||
    !order.includes("item")
  ) {
    throw new Error("Urutan input TFLite tidak valid.");
  }

  if (
    !Number.isInteger(indeksUser) ||
    indeksUser < 0 ||
    !Number.isInteger(indeksItem) ||
    indeksItem < 0
  ) {
    throw new Error("Indeks pengguna atau item tidak valid.");
  }

  return order.map((nama) =>
    new Int32Array([
      nama === "user" ? indeksUser : indeksItem,
    ]).buffer,
  );
}

/**
 * Mengambil Top-K rekomendasi.
 */
export function urutkanTopK(
  skor: ArrayLike<number>,
  items: string[],
  sudahDicoba: Set<string>,
  tersedia: Set<string>,
  k: number,
): { slug: string; skor: number }[] {
  if (!Number.isInteger(k) || k <= 0) {
    return [];
  }

  const kandidat: {
    slug: string;
    skor: number;
    i: number;
  }[] = [];

  const sudahDitambahkan = new Set<string>();

  for (let i = 0; i < items.length; i++) {
    const slug = items[i];
    const nilai = skor[i];

    if (
      sudahDicoba.has(slug) ||
      !tersedia.has(slug) ||
      !Number.isFinite(nilai) ||
      sudahDitambahkan.has(slug)
    ) {
      continue;
    }

    sudahDitambahkan.add(slug);

    kandidat.push({
      slug,
      skor: nilai,
      i,
    });
  }

  kandidat.sort(
    (a, b) => b.skor - a.skor || a.i - b.i,
  );

  return kandidat
    .slice(0, k)
    .map(({ slug, skor }) => ({ slug, skor }));
}