#!/usr/bin/env python3
"""
Pendamping train.py dosen (train.py TIDAK diubah) ΓÇö membuat mapping.json untuk aplikasi.

Kenapa perlu: model.tflite hanya tahu INDEKS (user ke-0.., item ke-0..). train.py memberi
indeks dengan  sorted(set(user_id))  dan  sorted(set(item_id))  tetapi tidak menyimpannya.
Skrip ini menghitung ulang dengan aturan yang SAMA dari CSV yang SAMA, lalu menyimpan:
  - items       : daftar item_id, urutan = indeks item di model
  - users       : daftar user_id (sudah di-hash di CSV), urutan = indeks user di model
  - popularity  : jumlah pelanggan per item (untuk fallback cold-start)
  - input_order : urutan input di FILE TFLITE ΓÇö BUKAN urutan di kode Keras!
                  (converter mengubah urutan: 'item' lebih dulu, lalu 'user')

Pakai : python export_mapping.py --data data.csv     (jalankan SETELAH train.py, folder yang sama)
Output: mapping.json
"""
import argparse
import csv
import json
import os

os.environ["TF_CPP_MIN_LOG_LEVEL"] = "2"
import tensorflow as tf  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))

ap = argparse.ArgumentParser()
ap.add_argument("--data", required=True, help="CSV yang SAMA dengan yang dipakai train.py")
args = ap.parse_args()

with open(args.data, newline="", encoding="utf-8") as f:
    rows = [r for r in csv.DictReader(f) if r.get("user_id")]     # filter sama dengan train.py
users = sorted({r["user_id"] for r in rows})
items = sorted({r["item_id"] for r in rows})
pairs = {(r["user_id"], r["item_id"]) for r in rows}
popularity = {it: sum(1 for (_, i) in pairs if i == it) for it in items}

# --- cocokkan dengan metrics.json hasil train.py ---
with open(os.path.join(HERE, "metrics.json"), encoding="utf-8") as f:
    metrics = json.load(f)
if metrics["n_users"] != len(users) or metrics["n_items"] != len(items):
    raise SystemExit(
        f"[error] CSV tidak sama dengan data latih: metrics.json user={metrics['n_users']} item={metrics['n_items']}, "
        f"CSV user={len(users)} item={len(items)}. Pakai CSV yang sama dengan train.py."
    )

# --- urutan input di file .tflite (berdasarkan indeks tensor) ---
interp = tf.lite.Interpreter(model_path=os.path.join(HERE, "model.tflite"))
interp.allocate_tensors()
order = []
for d in sorted(interp.get_input_details(), key=lambda d: d["index"]):
    n = d["name"].lower()
    kind = "user" if "user" in n else "item" if "item" in n else None
    if kind is None or [int(x) for x in d["shape"]] != [1] or d["dtype"].__name__ != "int32":
        raise SystemExit(f"[error] input TFLite tidak dikenali: {d['name']} {d['shape']} {d['dtype']}")
    order.append(kind)
if sorted(order) != ["item", "user"]:
    raise SystemExit(f"[error] input TFLite harus tepat 1 user + 1 item, dapat: {order}")

out = {
    "items": items,
    "users": users,
    "popularity": popularity,
    "input_order": order,
    "n_users": len(users),
    "n_items": len(items),
    "data_source": metrics.get("data_source"),
}
with open(os.path.join(HERE, "mapping.json"), "w", encoding="utf-8") as f:
    json.dump(out, f, indent=2)
print(f"[ok] mapping.json: {len(users)} user, {len(items)} item, input_order={order}")
print("[info] Salin ke assets/ai/: model.tflite -> recommender.tflite, "
      "metrics.json -> recommender_metrics.json, mapping.json -> recommender_mapping.json")
