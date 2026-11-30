# Generator dataset DUMMY rekomendasi Corte Barbershop — format dosen: user_id,item_id
# Satu baris = satu interaksi positif (pelanggan pernah memakai/membeli item itu).
# Pelanggan dibuat dari beberapa "gaya" supaya ada pola "yang suka X biasanya juga suka Y".
#
# Agar fitur personal bisa didemokan di HP, tambahkan akun demo Anda:
#   python buat_dummy.py --uuid <UUID akun di Supabase Auth> [--uuid <UUID lain> ...]
# UUID di-hash md5 (sama dengan export_data.sql & aplikasi) lalu dimasukkan sebagai
# pelanggan dummy berpola "gaya" tertentu. Tanpa --uuid, semua akun di HP = cold-start.
import argparse, hashlib
import numpy as np, pandas as pd

ap = argparse.ArgumentParser()
ap.add_argument("--uuid", action="append", default=[], help="UUID akun demo (boleh berulang)")
args = ap.parse_args()

rng = np.random.default_rng(55)
N_USER = 200

# gaya pelanggan -> bobot kesukaan tiap item (item_id = slug nama layanan/produk)
GAYA = {
    "klasik_rapi": {"senior_barber": .9, "haircut_hair_wash": .6, "pomade_water_based": .8,
                    "hair_tonic": .6, "hair_powder": .4},
    "premium_grooming": {"haircut_by_owner": .9, "face_mask": .8, "ear_candle": .6, "creambath": .4,
                         "pomade_clay": .7, "hair_serum": .5},
    "perawatan_rambut": {"haircut_hair_wash": .6, "creambath": .9, "hair_spa": .8,
                         "shampoo_anti_ketombe": .8, "hair_serum": .6, "hair_tonic": .4},
    "tampil_beda": {"basic_color": .7, "fashion_color": .5, "perm_and_curly": .5, "smoothing": .4,
                    "haircut_by_owner": .5, "sea_salt_spray": .8, "pomade_clay": .5},
}
POPULER = ["senior_barber", "haircut_hair_wash", "pomade_water_based"]

def ambil(g):
    """Satu pelanggan: tiap item bergaya muncul dengan peluang bobotnya + 0-1 item populer."""
    its = {i for i, w in g.items() if rng.random() < w}
    if rng.random() < 0.5:
        its.add(POPULER[rng.integers(len(POPULER))])
    return its

rows = []
nama_gaya = list(GAYA)
for u in range(N_USER):
    its = ambil(GAYA[nama_gaya[u % len(nama_gaya)]])
    if len(its) < 3:                      # pastikan tiap pelanggan punya >=3 interaksi
        its |= set(rng.choice(list(GAYA[nama_gaya[u % len(nama_gaya)]]), 3, replace=False))
    rows += [(f"dummy_{u:04d}", i) for i in sorted(its)]

for k, uuid in enumerate(args.uuid):
    uid = hashlib.md5(uuid.strip().encode()).hexdigest()
    g = GAYA[nama_gaya[k % len(nama_gaya)]]
    its = ambil(g) or set(list(g)[:3])
    if len(its) < 3: its |= set(list(g)[:3])
    # akun demo: sisakan 1-2 item gaya yang BELUM dipakai, agar ada yang bisa direkomendasikan
    its = set(sorted(its)[:max(3, len(its) - 2)])
    rows += [(uid, i) for i in sorted(its)]
    print(f"akun demo {uuid[:8]}… -> gaya {nama_gaya[k % len(nama_gaya)]}, {len(its)} interaksi: {sorted(its)}")

df = pd.DataFrame(rows, columns=["user_id", "item_id"]).drop_duplicates()
df.to_csv("data_dummy.csv", index=False)
print(len(df), "interaksi;", df.user_id.nunique(), "pelanggan;", df.item_id.nunique(), "item")
