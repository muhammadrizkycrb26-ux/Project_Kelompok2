-- Jalankan di Supabase -> SQL Editor, lalu "Download CSV" dan simpan sebagai data.csv.
-- Format dosen: user_id,item_id  (satu baris = satu interaksi positif; duplikat dibuang oleh UNION).
--   user_id = md5 dari id akun  -> CSV TIDAK memuat data pribadi; aplikasi menghitung md5 yang sama
--   item_id = slug nama layanan / produk (huruf kecil, rangkaian non a-z0-9 -> satu "_")
--
-- PERIKSA dulu nama kolom di Table Editor, sesuaikan bila beda:
--   booking.user_id, pesanan.user_id   (kolom pemilik data, dipakai RLS)
--   item_pesanan.pesanan_id            (kolom FK ke pesanan.id)
-- Opsional: tambah  AND user_id NOT IN (SELECT id FROM profil WHERE role = 'admin')  untuk membuang akun admin.
select md5(b.user_id::text) as user_id,
       trim(both '_' from regexp_replace(lower(btrim(b.layanan_nama)), '[^a-z0-9]+', '_', 'g')) as item_id
from booking b
where b.status <> 'Batal'

union

select md5(p.user_id::text),
       trim(both '_' from regexp_replace(lower(btrim(i.nama)), '[^a-z0-9]+', '_', 'g'))
from pesanan p
join item_pesanan i on i.pesanan_id = p.id
where p.status <> 'Batal'

order by 1, 2;
