#!/usr/bin/env python3

import argparse
import hashlib
import os

import numpy as np
import pandas as pd

ap = argparse.ArgumentParser()
ap.add_argument("--uuid", action="append", default=[])
ap.add_argument("--users", type=int, default=200)
ap.add_argument("--seed", type=int, default=55)
args = ap.parse_args()

if args.users < 20 or args.users > 9999:
    raise SystemExit("Jumlah pengguna harus antara 20 dan 9999.")

rng = np.random.default_rng(args.seed)

# Seluruh item berdasarkan katalog aktual Supabase.
ITEMS = [
    "basic_color",
    "comma_hair",
    "creambath",
    "curtain_haircut",
    "ear_candle",
    "face_mask",
    "fashion_color",
    "haicut_botak",
    "hair_spa",
    "haircut_hair_wash",
    "haircut_by_owner_barbershop",
    "longtrim_haircut",
    "low_fade_haircut",
    "perm_and_curly",
    "senior_barber",
    "smoothing",
    "tapper_fade_haircut",
    "conditioner",
    "hair_powder",
    "hair_tonic",
    "pomade_clay",
    "sea_salt_spray",
    "shampoo_anti_ketombe",
]

# Pola preferensi pelanggan.
GAYA = {
    "klasik_rapi": {
        "senior_barber": 0.90,
        "haircut_hair_wash": 0.75,
        "haircut_by_owner_barbershop": 0.30,
        "comma_hair": 0.40,
        "curtain_haircut": 0.30,
        "longtrim_haircut": 0.35,
        "pomade_clay": 0.65,
        "hair_powder": 0.55,
        "hair_tonic": 0.45,
        "conditioner": 0.25,
    },

    "modern_fade": {
        "low_fade_haircut": 0.90,
        "tapper_fade_haircut": 0.85,
        "haircut_hair_wash": 0.55,
        "comma_hair": 0.40,
        "curtain_haircut": 0.45,
        "hair_powder": 0.70,
        "sea_salt_spray": 0.70,
        "pomade_clay": 0.65,
        "senior_barber": 0.25,
        "haicut_botak": 0.10,
    },

    "hair_care": {
        "creambath": 0.90,
        "hair_spa": 0.85,
        "shampoo_anti_ketombe": 0.85,
        "hair_tonic": 0.75,
        "conditioner": 0.80,
        "face_mask": 0.35,
        "haircut_hair_wash": 0.35,
        "ear_candle": 0.25,
    },

    "color_styling": {
        "basic_color": 0.85,
        "fashion_color": 0.75,
        "perm_and_curly": 0.65,
        "smoothing": 0.60,
        "sea_salt_spray": 0.55,
        "hair_powder": 0.35,
        "curtain_haircut": 0.25,
        "comma_hair": 0.25,
        "hair_spa": 0.25,
    },

    "premium_treatment": {
        "haircut_by_owner_barbershop": 0.85,
        "face_mask": 0.70,
        "ear_candle": 0.60,
        "creambath": 0.50,
        "conditioner": 0.50,
        "hair_tonic": 0.40,
        "hair_spa": 0.40,
        "senior_barber": 0.30,
        "longtrim_haircut": 0.35,
    },

    "simple_cut": {
        "haicut_botak": 0.85,
        "senior_barber": 0.65,
        "haircut_hair_wash": 0.40,
        "low_fade_haircut": 0.25,
        "tapper_fade_haircut": 0.25,
        "hair_tonic": 0.30,
    },
}

def ambil_item(gaya):
    pilihan = {
        item
        for item, bobot in GAYA[gaya].items()
        if rng.random() < bobot
    }

    # Sedikit variasi agar pola tidak terlalu kaku.
    if rng.random() < 0.25:
        kandidat = [
            item for item in ITEMS
            if item not in pilihan
        ]

        if kandidat:
            pilihan.add(str(rng.choice(kandidat)))

    # Minimal tiga interaksi per pengguna.
    while len(pilihan) < 3:
        kandidat = [
            item for item in GAYA[gaya]
            if item not in pilihan
        ]

        pilihan.add(
            kandidat[int(rng.integers(len(kandidat)))]
        )

    return pilihan


rows = []
nama_gaya = list(GAYA.keys())

# Membuat pengguna sintetis.
for u in range(args.users):
    gaya = nama_gaya[u % len(nama_gaya)]
    items = ambil_item(gaya)

    rows.extend(
        (f"dummy_{u:04d}", item)
        for item in sorted(items)
    )

pairs = set(rows)

# Memastikan seluruh 23 item memiliki interaksi.
for item in ITEMS:
    pengguna_item = {
        user for user, nama_item in pairs
        if nama_item == item
    }

    while len(pengguna_item) < min(5, args.users):
        indeks = int(rng.integers(args.users))
        user = f"dummy_{indeks:04d}"

        if (user, item) not in pairs:
            pairs.add((user, item))
            pengguna_item.add(user)

# Menambahkan akun demo Supabase.
demo_hashes = set()

for index, raw_uuid in enumerate(args.uuid):
    raw_uuid = raw_uuid.strip()

    if not raw_uuid:
        continue

    uid = hashlib.md5(
        raw_uuid.encode("utf-8")
    ).hexdigest()

    if uid in demo_hashes:
        continue

    demo_hashes.add(uid)

    gaya = nama_gaya[index % len(nama_gaya)]
    items = ambil_item(gaya)

    pairs.update(
        (uid, item)
        for item in items
    )

    print(
        f"[demo] Akun {uid[:8]}... | "
        f"Gaya: {gaya} | "
        f"{len(items)} interaksi"
    )

# Menyimpan dataset.
df = pd.DataFrame(
    sorted(pairs),
    columns=["user_id", "item_id"]
)

HERE = os.path.dirname(os.path.abspath(__file__))
OUTPUT = os.path.join(HERE, "data_dummy.csv")

df.to_csv(
    OUTPUT,
    index=False,
    encoding="utf-8"
)

pengguna_dummy = df[
    df["user_id"].str.startswith("dummy_")
]["user_id"].nunique()

pengguna_demo = df[
    ~df["user_id"].str.startswith("dummy_")
]["user_id"].nunique()

print("\n========== HASIL DATASET ==========")
print(f"Total interaksi    : {len(df)}")
print(f"Pengguna sintetis  : {pengguna_dummy}")
print(f"Akun demo          : {pengguna_demo}")
print(f"Total pengguna     : {df['user_id'].nunique()}")
print(f"Jumlah item        : {df['item_id'].nunique()}")
print(f"Lokasi dataset     : {OUTPUT}")

print("\n========== DISTRIBUSI ITEM ==========")

print(
    df.groupby("item_id")
      .size()
      .sort_values(ascending=False)
      .to_string()
)

print("\n[OK] Dataset berhasil dibuat.")
