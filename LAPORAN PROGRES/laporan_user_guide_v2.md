# USER GUIDE
# CORTE BARBERSHOP

**Versi Panduan:** 2.0.0  
**Versi Aplikasi:** 1.0.0  
**Tanggal:** 18 Desember 2026  
**Kelompok:** 2 — Kelas A  
**Mata Kuliah:** Pemrograman Mobile  
**Dosen Pengampu:** Mohammad Firdaus, M.Kom

## Anggota Kelompok

1. Mohammad Rizky Saputra
2. Ahmad Aly
3. Alvin Ferdiansyah
4. Abdullah Assegaf

---

# Daftar Isi

1. [Pengantar](#1-pengantar)
2. [Cara Instalasi](#2-cara-instalasi)
3. [Akun dan Peran](#3-akun-dan-peran)
   - Registrasi Akun
   - Login dengan Email dan Kata Sandi
   - Login dan Registrasi dengan Google
   - Lupa Kata Sandi
4. [Panduan Penggunaan Fitur](#4-panduan-penggunaan-fitur)
   - A. Fitur Pelanggan
   - B. Fitur Admin
5. [Troubleshooting](#5-troubleshooting)
6. [FAQ](#6-faq)
7. [Changelog](#7-changelog)

---

# 1. Pengantar

Corte Barbershop merupakan aplikasi mobile yang dikembangkan untuk memudahkan pelanggan dalam mengakses layanan barbershop dan membeli produk perawatan rambut.

Aplikasi ini menyediakan informasi layanan, harga, deskripsi, serta jadwal booking yang dapat dipilih pelanggan sesuai ketersediaan waktu.

Selain layanan booking, Corte Barbershop menyediakan fitur Shop yang memungkinkan pelanggan melihat katalog produk, mengetahui harga dan stok, menambahkan produk ke keranjang, serta membuat pesanan.

Pelanggan juga dapat memantau riwayat booking dan pembelian produk melalui halaman Pesanan.

Aplikasi ini dilengkapi dengan sistem rekomendasi berbasis Artificial Intelligence (AI) yang membantu memberikan rekomendasi layanan dan produk berdasarkan pola interaksi pelanggan.

Pengelolaan data aplikasi dilakukan oleh admin melalui dashboard khusus yang menyediakan fitur pengelolaan pesanan, produk, dan layanan.

## Ruang Lingkup User Guide V2

Panduan versi 2.0.0 disusun berdasarkan implementasi source code pada branch main yang diperiksa pada 18 Desember 2026.

Pembaruan dokumentasi mencakup:

- Penyempurnaan panduan autentikasi.
- Pemulihan kata sandi.
- Ketentuan pemilihan jadwal booking.
- Pengelolaan keranjang dan checkout.
- Penggunaan mode gelap.
- Sistem rekomendasi berbasis AI.
- Pengelolaan pesanan oleh admin.
- Pengelolaan katalog produk dan layanan.
- Pengelolaan foto produk dan layanan.
- Penyempurnaan troubleshooting dan FAQ.

Panduan ini ditujukan kepada pelanggan dan admin Corte Barbershop.

---

# 2. Cara Instalasi

## Prasyarat

- Smartphone dengan sistem operasi Android.
- File APK Corte Barbershop.
- Koneksi internet.
- Ruang penyimpanan yang mencukupi.

## Langkah Instalasi

1. Buka tautan unduhan APK yang diberikan oleh kelompok pengembang.
2. Unduh file APK Corte Barbershop.
3. Buka file APK yang telah diunduh.
4. Pastikan APK berasal dari sumber pengembang yang tepercaya.
5. Ikuti petunjuk instalasi yang ditampilkan oleh Android.
6. Ketuk tombol **Instal**.
7. Tunggu hingga proses instalasi selesai.
8. Ketuk **Buka** untuk menjalankan aplikasi.

**Tautan distribusi aplikasi:**

[Unduh Corte Barbershop](https://drive.google.com/drive/folders/1_th5H6fQD_DRAXEyZ6KZN3WiCqjKOFdT?hl=ID)

Pastikan menggunakan APK terbaru yang telah disetujui oleh kelompok pengembang. Isi folder unduhan belum diverifikasi secara langsung.

**Hasil:** Aplikasi Corte Barbershop berhasil terpasang pada perangkat Android.

---

# 3. Akun dan Peran

Aplikasi Corte Barbershop memiliki dua jenis pengguna dengan hak akses yang berbeda.

| Peran | Hak Akses |
|---|---|
| Pelanggan | Home, Booking, Shop, Pesanan, Profil, dan Rekomendasi AI |
| Admin | Dashboard Admin, pengelolaan pesanan, produk, dan layanan |

## 3.1 Registrasi Akun

**Tujuan:** Membuat akun pelanggan baru.

**Prasyarat:**

- Memiliki alamat email aktif.
- Memiliki nomor HP.
- Memiliki koneksi internet.

### Langkah-langkah

1. Buka aplikasi Corte Barbershop.
2. Pada halaman Login, ketuk **Daftar sekarang**.
3. Masukkan nama lengkap.
4. Masukkan alamat email.
5. Masukkan nomor HP.
6. Buat kata sandi.
7. Masukkan kembali kata sandi pada kolom konfirmasi.
8. Ketuk **Buat Akun**.
9. Tunggu hingga proses registrasi selesai.
10. Setelah registrasi berhasil, pengguna diarahkan kembali ke halaman Login.

### Ketentuan Registrasi

- Nama minimal 3 karakter.
- Email harus memiliki format yang valid.
- Nomor HP harus memenuhi format yang diterima aplikasi.
- Kata sandi minimal 8 karakter.
- Kata sandi harus mengandung huruf besar, huruf kecil, dan angka.
- Konfirmasi kata sandi harus sesuai dengan kata sandi yang dibuat.

**Hasil:** Akun pelanggan berhasil dibuat dan dapat digunakan untuk masuk ke aplikasi. Jika diperlukan, lakukan konfirmasi email terlebih dahulu.


---

## 3.2 Login dengan Email dan Kata Sandi

**Tujuan:** Masuk ke dalam aplikasi menggunakan akun yang telah terdaftar.

### Langkah-langkah

1. Buka aplikasi Corte Barbershop.
2. Masukkan alamat email yang telah didaftarkan.
3. Masukkan kata sandi.
4. Ketuk **Masuk**.
5. Tunggu hingga proses autentikasi selesai.

Pengguna dapat menggunakan pilihan **Lihat/Sembunyikan** untuk memeriksa kata sandi.

### Hasil

- Pelanggan diarahkan ke halaman Home.
- Admin diarahkan ke Dashboard Admin sesuai hak akses akun.

Apabila login gagal, periksa kembali email, kata sandi, dan koneksi internet.

---

## 3.3 Login dan Registrasi dengan Google

Corte Barbershop menyediakan fitur autentikasi menggunakan akun Google.

### Langkah-langkah

1. Buka halaman Login atau Registrasi.
2. Ketuk **Masuk dengan Google** atau **Daftar dengan Google**.
3. Pilih akun Google yang ingin digunakan.
4. Ikuti proses autentikasi Google.
5. Tunggu hingga aplikasi kembali terbuka.

**Hasil:** Pengguna berhasil masuk ke aplikasi menggunakan akun Google.

Apabila terjadi kendala, pastikan koneksi internet tersedia dan ulangi proses autentikasi.

---

## 3.4 Lupa Kata Sandi

**Tujuan:** Membantu pengguna memulihkan akses akun apabila lupa kata sandi.

### Langkah-langkah

1. Buka halaman Login.
2. Ketuk **Lupa kata sandi?**.
3. Masukkan alamat email yang terdaftar.
4. Ketuk **Kirim tautan reset**.
5. Periksa kotak masuk email, termasuk folder spam.
6. Buka tautan pemulihan kata sandi pada perangkat yang sama.
7. Pada halaman **Buat kata sandi baru**, masukkan kata sandi baru.
8. Masukkan kembali kata sandi baru pada kolom konfirmasi.
9. Pastikan kata sandi memenuhi ketentuan yang berlaku.
10. Ketuk **Simpan kata sandi**.
11. Setelah muncul pesan berhasil, ketuk **Ke halaman masuk**.
12. Login menggunakan kata sandi baru.

**Hasil:** Kata sandi akun berhasil diperbarui melalui tautan pemulihan yang valid.

Apabila tautan tidak dapat digunakan, pengguna dapat meminta tautan reset baru.

---

# 4. Panduan Penggunaan Fitur

## A. Fitur Pelanggan

## 4.1 Home

Halaman Home merupakan halaman utama aplikasi yang menyediakan informasi Corte Barbershop, katalog layanan, dan akses menuju fitur lainnya.

### Langkah-langkah

1. Login menggunakan akun pelanggan.
2. Aplikasi menampilkan halaman Home.
3. Lihat informasi pengenalan Corte Barbershop.
4. Periksa informasi jam operasional.
5. Gulir halaman untuk melihat katalog layanan.
6. Gunakan kolom pencarian untuk mencari layanan.
7. Pilih kategori layanan yang tersedia.
8. Ketuk layanan atau tombol **Booking Sekarang** untuk membuka halaman Booking.
9. Periksa kembali pilihan layanan pada formulir Booking.
10. Ketuk **Belanja sekarang** untuk membuka halaman Shop.

### Kategori Layanan

- Haircut.
- Treatment.
- Coloring.
- Styling.

### Jam Operasional

Setiap hari pukul 09.00–21.00.

Pada halaman Home juga tersedia fitur rekomendasi layanan dan produk berbasis AI.

---

## 4.2 Booking Layanan

**Tujuan:** Memudahkan pelanggan melakukan reservasi jadwal layanan barbershop.

### Langkah-langkah

1. Ketuk menu **Booking**.
2. Periksa nama pelanggan yang terisi dari akun.
3. Isi atau ubah nama pelanggan apabila diperlukan.
4. Pilih layanan yang ingin dipesan.
5. Perhatikan deskripsi dan harga layanan.
6. Jika layanan memiliki variasi harga, pilih panjang rambut yang sesuai.
7. Pilih tanggal kunjungan.
8. Pilih jam booking yang masih tersedia.
9. Periksa ringkasan booking.
10. Pastikan informasi pelanggan, layanan, jadwal, dan harga sudah benar.
11. Ketuk **Konfirmasi Booking**.
12. Konfirmasi kembali pemesanan melalui dialog yang ditampilkan.

### Ketentuan Booking

- Booking dapat dilakukan hingga tujuh hari termasuk hari ini.
- Jam operasional adalah 09.00–21.00.
- Interval pilihan waktu adalah 30 menit.
- Estimasi durasi layanan adalah 60 menit.
- Jadwal mulai terakhir adalah pukul 20.00.
- Slot yang bertabrakan dengan booking lain tidak tersedia.
- Untuk booking hari ini, pilihan waktu memiliki jeda minimal 30 menit yang dibulatkan ke interval slot.
- Pilihan jadwal diperbarui setiap menit.

**Hasil:** Booking berhasil disimpan ke database dan dapat dilihat melalui menu Pesanan.

Apabila jadwal tidak lagi tersedia, pelanggan harus memilih jadwal alternatif.

---

## 4.3 Shop

**Tujuan:** Memudahkan pelanggan membeli produk perawatan rambut.

### Langkah-langkah

1. Ketuk menu **Shop**.
2. Lihat daftar produk yang tersedia.
3. Gunakan kolom pencarian untuk menemukan produk.
4. Pilih kategori produk.
5. Periksa nama, deskripsi, harga, dan stok produk.
6. Ketuk tombol **+ Keranjang**.
7. Ketuk ikon keranjang untuk melihat produk yang dipilih.
8. Atur jumlah produk menggunakan tombol tambah atau kurang.
9. Periksa subtotal belanja.
10. Ketuk **Lanjut Checkout**.
11. Periksa kembali ringkasan pesanan.
12. Pilih metode pembayaran.
13. Ketuk **Konfirmasi Pesanan**.

### Kategori Produk

- Semua.
- Styling.
- Perawatan.

### Pengelolaan Keranjang

- Tombol tambah digunakan untuk menambah jumlah produk.
- Tombol kurang digunakan untuk mengurangi jumlah produk.
- Jika jumlah produk menjadi nol, produk dihapus dari keranjang.
- Jumlah produk tidak boleh melebihi stok yang tersedia.
- Gunakan **Kembali ke Keranjang** untuk mengubah daftar belanja sebelum konfirmasi.

### Metode Pembayaran

- Transfer Bank.
- E-Wallet.
- Debit.

**Catatan:** Metode pembayaran masih berupa simulasi pencatatan pesanan dan belum terhubung dengan payment gateway. Ongkos kirim belum dihitung.

Produk dengan stok habis tidak dapat ditambahkan ke keranjang.

**Hasil:** Pesanan produk tersimpan di database dan stok produk diperbarui sesuai jumlah pembelian.

---

## 4.4 Pesanan

Halaman Pesanan digunakan untuk memantau riwayat booking layanan dan pembelian produk.

### Langkah-langkah

1. Ketuk menu **Pesanan**.
2. Lihat ringkasan jumlah pesanan.
3. Periksa jumlah pesanan yang menunggu proses.
4. Periksa jumlah pesanan yang telah selesai.
5. Lihat bagian Booking Terbaru apabila tersedia.
6. Gulir ke bagian Riwayat Pesanan.
7. Gunakan filter untuk memilih jenis pesanan.
8. Periksa informasi dan status pesanan.

### Filter Pesanan

- Semua.
- Booking.
- Produk.

### Status Pesanan

| Status | Keterangan |
|---|---|
| Menunggu Proses | Pesanan menunggu penanganan admin |
| Sedang Dikirim | Pesanan produk dalam proses pengiriman |
| Selesai | Pesanan telah diselesaikan |
| Batal | Pesanan telah dibatalkan |

### Membatalkan Pesanan

1. Pilih pesanan yang ingin dibatalkan.
2. Pastikan status pesanan masih **Menunggu Proses**.
3. Ketuk **Batalkan**.
4. Konfirmasi pembatalan.
5. Periksa perubahan status pesanan.

Pelanggan hanya dapat membatalkan pesanan yang masih berstatus Menunggu Proses.

Untuk memperbarui daftar pesanan, tarik layar ke bawah untuk melakukan refresh.

**Hasil:** Pelanggan dapat memantau riwayat dan perkembangan status pesanan.

---

## 4.5 Profil

Halaman Profil digunakan untuk menampilkan dan mengelola informasi akun pelanggan.

### Mengedit Profil

1. Ketuk menu **Profil**.
2. Periksa informasi nama, email, dan nomor HP.
3. Ketuk **Edit Profil**.
4. Ubah nama lengkap apabila diperlukan.
5. Ubah nomor HP apabila diperlukan.
6. Ketuk **Simpan**.
7. Tunggu hingga data berhasil diperbarui.

### Preferensi Aplikasi

Pengguna dapat membuka menu Preferensi Aplikasi pada bagian Pengaturan.

Preferensi yang tersedia meliputi:

- Notifikasi.
- Mode gelap.

### Mengaktifkan Mode Gelap

1. Buka halaman Profil.
2. Pilih **Preferensi Aplikasi**.
3. Aktifkan sakelar Mode Gelap.
4. Ketuk **Selesai**.
5. Tampilan halaman pelanggan berubah menjadi mode gelap.

Untuk kembali ke mode terang, nonaktifkan sakelar Mode Gelap.

Mode gelap diterapkan pada halaman Home, Booking, Shop, Pesanan, Profil, kartu rekomendasi, dan navigasi pelanggan.

**Catatan:** Preferensi masih bersifat lokal dan belum tersimpan secara permanen. Mode gelap dapat kembali ke mode terang setelah aplikasi dimuat ulang. Pengaturan notifikasi masih berupa preferensi demo dan belum menunjukkan pengiriman notifikasi aktual.

### Keluar dari Akun

1. Buka halaman Profil.
2. Ketuk **Logout**.
3. Ketuk **Ya, Logout**.
4. Aplikasi kembali ke halaman Login.

---

## 4.6 Rekomendasi AI

Corte Barbershop menyediakan sistem rekomendasi berbasis Artificial Intelligence untuk membantu pelanggan menemukan layanan dan produk yang sesuai.

Sistem menggunakan pendekatan Collaborative Filtering dengan model TensorFlow Lite (TFLite).

### Cara Menggunakan

1. Login menggunakan akun pelanggan.
2. Buka halaman Home.
3. Gulir halaman hingga menemukan bagian **Rekomendasi Untuk Kamu**.
4. Tunggu hingga rekomendasi selesai dimuat.
5. Geser kartu secara horizontal untuk melihat rekomendasi.
6. Pilih rekomendasi layanan untuk menuju halaman Booking.
7. Periksa dan pilih kembali layanan yang dimaksud pada formulir Booking.
8. Pilih rekomendasi produk untuk menuju halaman Shop.

Sistem dapat menampilkan hingga lima rekomendasi berdasarkan kandidat yang tersedia.

### Cara Kerja Rekomendasi

- Sistem menggunakan pola interaksi pelanggan serupa.
- Riwayat booking dan pembelian produk digunakan untuk mengetahui item yang sudah pernah dicoba.
- Pesanan berstatus Batal tidak dihitung sebagai riwayat rekomendasi.
- Item yang sudah pernah dicoba disaring dari kandidat rekomendasi.
- Produk dengan stok habis tidak ditampilkan sebagai kandidat rekomendasi.
- Jika model tidak tersedia atau akun belum dikenali, sistem menggunakan fallback katalog.

### Sumber Rekomendasi

| Sumber | Keterangan |
|---|---|
| TFLite | Rekomendasi berdasarkan prediksi model AI |
| Populer / Katalog | Rekomendasi pengganti berdasarkan katalog |
| Campuran | Gabungan hasil model AI dan rekomendasi katalog |

Mesin rekomendasi mendukung penanda produk populer. Namun, pada implementasi Home yang diperiksa, penanda tersebut belum diteruskan ke mesin sehingga urutan katalog digunakan pada fallback.

### Evaluasi Model

Jika rekomendasi berasal sepenuhnya dari TFLite dan informasi evaluasi tersedia, aplikasi menampilkan metrik berikut:

- Precision@5.
- Recall@5.

Metrik tersebut merupakan hasil evaluasi pada data uji, bukan ukuran kecocokan pribadi setiap pelanggan.

Metrik tidak ditampilkan untuk rekomendasi campuran atau fallback.

### Catatan

- Rekomendasi ditampilkan secara otomatis pada halaman Home.
- Fitur AI bukan chatbot.
- Model TFLite berjalan pada build native Android yang mendukung modul tersebut.
- Expo Go dan versi web menggunakan mekanisme fallback JavaScript.
- Rekomendasi merupakan saran, bukan jaminan kecocokan produk atau layanan.

---

## B. Fitur Admin

Admin memiliki halaman khusus untuk mengelola kegiatan operasional Corte Barbershop.

Halaman admin hanya dapat diakses menggunakan akun yang memiliki hak akses admin.

---

## 4.7 Dashboard Admin

**Tujuan:** Memantau ringkasan kegiatan operasional Corte Barbershop.

### Langkah-langkah

1. Login menggunakan akun admin.
2. Aplikasi mengarahkan pengguna ke Dashboard Admin.
3. Buka tab Ringkasan.
4. Periksa informasi booking dan pesanan produk.
5. Periksa jumlah pesanan yang menunggu proses.
6. Periksa informasi pendapatan.
7. Perhatikan bagian Stok Menipis.
8. Ketuk **Segarkan Data** untuk memperbarui informasi.

### Informasi Dashboard

- Jumlah booking layanan.
- Jumlah pesanan produk.
- Jumlah pesanan yang menunggu proses.
- Ringkasan pendapatan dari pesanan berstatus Selesai.
- Informasi stok produk yang menipis.

Produk dikategorikan memiliki stok menipis ketika stok berjumlah 10 atau kurang. Daftar diurutkan berdasarkan stok terendah.

---

## 4.8 Kelola Pesanan

**Tujuan:** Mengelola booking layanan dan pembelian produk pelanggan.

### Langkah-langkah

1. Buka Dashboard Admin.
2. Pilih tab **Pesanan**.
3. Periksa daftar pesanan pelanggan.
4. Gunakan filter berdasarkan status pesanan.
5. Pilih tindakan yang sesuai dengan kondisi pesanan.

### Booking Layanan

1. Cari booking berstatus Menunggu Proses.
2. Periksa informasi pelanggan dan layanan.
3. Setelah layanan selesai dilakukan, ketuk **Tandai Selesai**.

### Pesanan Produk

1. Cari pesanan berstatus Menunggu Proses.
2. Ketuk **Kirim Pesanan** ketika produk mulai dikirim.
3. Status berubah menjadi Sedang Dikirim.
4. Setelah proses pengiriman selesai, ketuk **Tandai Selesai**.

### Pembatalan Pesanan

1. Pilih pesanan berstatus Menunggu Proses atau Sedang Dikirim.
2. Ketuk **Batalkan**.
3. Konfirmasi pembatalan pada dialog yang ditampilkan.

Pesanan yang telah Selesai atau Batal tidak menyediakan tindakan lanjutan.

**Hasil:** Status pesanan diperbarui dan perubahan tersimpan pada database.

---

## 4.9 Kelola Produk

Admin dapat menambahkan, mengubah, dan menghapus produk yang ditampilkan pada halaman Shop.

### Menambah Produk

1. Buka Dashboard Admin.
2. Pilih tab **Produk**.
3. Ketuk **+ Tambah Produk**.
4. Masukkan nama produk.
5. Pilih kategori produk.
6. Masukkan deskripsi produk.
7. Masukkan harga produk.
8. Masukkan jumlah stok.
9. Pilih foto produk apabila diperlukan.
10. Aktifkan **Tandai sebagai populer** apabila diperlukan.
11. Ketuk **Simpan**.

### Ketentuan Data Produk

- Nama produk minimal 3 karakter.
- Deskripsi minimal 5 karakter.
- Harga harus lebih dari nol.
- Stok wajib diisi dan boleh bernilai nol.
- Kategori produk adalah Styling atau Perawatan.

### Mengelola Foto Produk

1. Buka formulir tambah atau edit produk.
2. Ketuk **Pilih foto dari galeri**.
3. Pilih gambar produk dari penyimpanan perangkat.
4. Gunakan **Ganti foto** untuk mengganti gambar.
5. Gunakan **Hapus foto** untuk menghapus gambar.
6. Ketuk **Simpan**.

Apabila produk tidak memiliki foto, ikon emoji dapat digunakan sebagai pengganti.

### Mengedit Produk

1. Pilih produk yang ingin diperbarui.
2. Ketuk **Edit**.
3. Ubah informasi produk.
4. Ketuk **Simpan**.

### Menghapus Produk

1. Pilih produk yang ingin dihapus.
2. Ketuk **Hapus**.
3. Konfirmasi tindakan penghapusan.

**Hasil:** Perubahan katalog produk tersimpan pada database dan dapat ditampilkan pada halaman Shop pelanggan setelah data diperbarui.

---

## 4.10 Kelola Layanan

Admin dapat mengelola katalog layanan Corte Barbershop.

### Menambah Layanan

1. Buka Dashboard Admin.
2. Pilih tab **Layanan**.
3. Ketuk **+ Tambah Layanan**.
4. Masukkan nama layanan.
5. Pilih kategori.
6. Masukkan deskripsi layanan.
7. Masukkan harga layanan.
8. Pilih foto layanan apabila diperlukan.
9. Ketuk **Simpan**.

### Kategori Layanan

- Haircut.
- Treatment.
- Coloring.
- Styling.

### Ketentuan Data Layanan

- Nama layanan minimal 3 karakter.
- Deskripsi minimal 3 karakter dan maksimal 120 karakter.
- Harga layanan harus lebih dari nol.

### Variasi Harga Layanan

Admin dapat menetapkan harga berdasarkan panjang rambut.

1. Buka formulir tambah atau edit layanan.
2. Aktifkan pilihan **Harga beda per panjang rambut**.
3. Masukkan harga untuk rambut pendek.
4. Masukkan harga untuk rambut sedang.
5. Pastikan kedua harga lebih dari nol.
6. Ketuk **Simpan**.

### Mengelola Foto Layanan

1. Ketuk **Pilih foto dari galeri**.
2. Pilih gambar layanan.
3. Gunakan **Ganti foto** apabila ingin mengganti gambar.
4. Gunakan **Hapus foto** untuk menghapus foto khusus.
5. Ketuk **Simpan**.

Jika tidak menggunakan foto khusus, sistem menggunakan gambar bawaan.

### Mengedit Layanan

1. Gunakan kolom pencarian apabila diperlukan.
2. Pilih layanan yang ingin diperbarui.
3. Ketuk **Edit**.
4. Ubah informasi layanan.
5. Ketuk **Simpan**.

### Menghapus Layanan

1. Pilih layanan yang ingin dihapus.
2. Ketuk **Hapus**.
3. Konfirmasi penghapusan.

**Hasil:** Data layanan berhasil diperbarui dan dapat ditampilkan pada halaman Home serta Booking pelanggan.

---

## 4.11 Logout Admin

### Langkah-langkah

1. Buka Dashboard Admin.
2. Ketuk **Keluar**.
3. Tunggu hingga proses logout selesai.
4. Aplikasi kembali ke halaman Login.

**[SCREENSHOT AKTUAL — LOGOUT ADMIN]**

---

# 5. Troubleshooting

Berikut beberapa kendala yang mungkin terjadi ketika menggunakan aplikasi Corte Barbershop.

| Permasalahan | Kemungkinan Penyebab | Solusi |
|---|---|---|
| Login gagal | Email atau kata sandi salah | Periksa kembali informasi akun |
| Registrasi gagal | Data tidak valid | Periksa seluruh kolom registrasi |
| Login Google gagal | Koneksi atau autentikasi bermasalah | Periksa koneksi dan ulangi proses |
| Reset password gagal | Tautan sudah tidak berlaku | Minta tautan reset baru |
| Layanan tidak muncul | Katalog gagal dimuat | Periksa koneksi internet |
| Booking gagal | Jadwal tidak tersedia | Pilih jadwal lain |
| Produk tidak tampil | Data belum dimuat | Segarkan halaman Shop |
| Produk tidak dapat dibeli | Stok habis | Pilih produk yang masih tersedia |
| Checkout gagal | Stok berubah atau koneksi bermasalah | Periksa keranjang dan koneksi |
| Pesanan tidak muncul | Data belum diperbarui | Tarik layar ke bawah untuk refresh |
| Rekomendasi AI tidak muncul | Katalog belum dimuat | Tunggu dan periksa koneksi |
| AI menggunakan fallback | Akun belum dikenali model atau model tidak tersedia | Gunakan rekomendasi katalog |
| Dashboard Admin tidak terbuka | Akun tidak memiliki hak admin | Gunakan akun admin |
| Foto gagal disimpan | Koneksi atau proses unggah bermasalah | Pilih kembali foto dan ulangi penyimpanan |
| Mode gelap kembali terang | Preferensi belum tersimpan permanen | Aktifkan kembali melalui Profil |
| Layanan berbeda saat membuka Booking dari Home | Pilihan layanan belum diteruskan sepenuhnya | Pilih ulang layanan sebelum konfirmasi |

---

# 6. FAQ

## Apakah aplikasi memerlukan koneksi internet?

Ya. Koneksi internet diperlukan untuk autentikasi, pemuatan katalog, booking, pembelian produk, dan sinkronisasi database.

## Apakah Corte Barbershop memiliki fitur AI?

Ya. Aplikasi menyediakan sistem rekomendasi layanan dan produk menggunakan Collaborative Filtering berbasis TensorFlow Lite.

## Apakah AI tersebut merupakan chatbot?

Tidak. AI pada Corte Barbershop digunakan sebagai sistem rekomendasi, bukan chatbot percakapan.

## Apakah rekomendasi AI muncul secara otomatis?

Ya. Rekomendasi ditampilkan secara otomatis pada bagian Rekomendasi Untuk Kamu di halaman Home ketika kandidat tersedia.

## Apakah seluruh rekomendasi berasal dari model AI?

Tidak. Aplikasi dapat menggunakan fallback katalog ketika model AI tidak tersedia atau akun pelanggan belum dikenali.

## Apakah pembayaran sudah terintegrasi dengan bank?

Belum. Metode pembayaran masih berupa simulasi pencatatan pesanan dan belum terhubung dengan payment gateway.

## Apakah pelanggan dapat membatalkan booking?

Ya. Pembatalan dapat dilakukan selama pesanan masih berstatus Menunggu Proses.

## Apakah aplikasi mendukung mode gelap?

Ya. Mode gelap dapat diaktifkan melalui Preferensi Aplikasi pada halaman Profil.

## Apakah mode gelap tersimpan secara permanen?

Belum. Pengaturan mode gelap masih disimpan dalam memori aplikasi.

## Bagaimana admin mengelola produk dan layanan?

Admin menggunakan Dashboard Admin untuk menambahkan, mengedit, menghapus, serta memperbarui foto dan informasi katalog.

## Di mana data aplikasi disimpan?

Data akun, produk, layanan, booking, dan pesanan dikelola melalui Supabase. Model rekomendasi AI disertakan sebagai aset aplikasi.

## Apakah aplikasi dapat digunakan tanpa Expo Go?

Ya. Aplikasi dapat menggunakan build APK Android yang disediakan oleh kelompok pengembang. Inferensi TFLite memerlukan build native yang menyertakan modul tersebut.

---

# 7. Changelog

| Versi | Tanggal | Keterangan |
|---|---|---|
| 1.0.0 | 13 Desember 2026 | Penyusunan dokumentasi awal User Guide Corte Barbershop |
| 2.0.0 | 18 Desember 2026 | Penyempurnaan dokumentasi autentikasi, booking, checkout, rekomendasi AI, mode gelap, fitur admin, dan troubleshooting |

## 7.1 Perbandingan User Guide V1 dan V2

| Bagian | User Guide V1 | Penyesuaian User Guide V2 |
|---|---|---|
| Instalasi | Panduan instalasi dasar | Penjelasan distribusi APK |
| Registrasi | Langkah pembuatan akun | Penjelasan validasi data |
| Login | Email dan Google | Penyempurnaan alur autentikasi |
| Lupa Kata Sandi | Pengiriman tautan reset | Alur pemulihan hingga login menggunakan kata sandi baru |
| Home | Katalog dan navigasi | Penjelasan akses layanan dan pemeriksaan pilihan booking |
| Booking | Pemilihan jadwal | Penjelasan interval, durasi, ketersediaan, dan batas waktu |
| Shop | Keranjang dan checkout | Pengelolaan jumlah produk dan ketentuan pembayaran simulasi |
| Pesanan | Riwayat dan status | Penjelasan filter, pembatalan, dan refresh |
| Profil | Informasi akun dan preferensi | Penjelasan penerapan mode gelap |
| Rekomendasi AI | Model rekomendasi TFLite dan fallback | Penjelasan kandidat, sumber rekomendasi, dan metrik evaluasi |
| Dashboard Admin | Ringkasan operasional | Penjelasan batas stok menipis |
| Kelola Pesanan | Pengelolaan status | Penjelasan tindakan berdasarkan status |
| Kelola Produk | Tambah, edit, dan hapus | Penjelasan validasi, produk populer, dan pengelolaan foto |
| Kelola Layanan | Tambah, edit, dan hapus | Penjelasan variasi harga, validasi, dan pengelolaan foto |
| Troubleshooting | Kendala umum | Penambahan solusi sesuai implementasi aplikasi |
| FAQ | Pertanyaan dasar | Penambahan informasi AI dan mode gelap |

Perbandingan tersebut menunjukkan penyempurnaan dokumentasi berdasarkan source code terbaru, bukan berarti seluruh fitur tersebut baru ditambahkan setelah versi pertama.

## 7.2 Sumber dan Verifikasi

**Repositori GitHub:**

https://github.com/muhammadrizkycrb26-ux/Project_Kelompok2

**Branch:** main

**Commit yang diperiksa:** c5e5442b25575b4c1b245c11e403ed97804cb332

**Tanggal pemeriksaan:** 18 Desember 2026.

**Acuan dokumentasi:** laporan_user_guide.md

Panduan disusun berdasarkan pemeriksaan statis source code. Pengujian APK, autentikasi, koneksi database, dan tampilan aktual belum dilakukan secara langsung.

Seluruh penanda screenshot perlu diganti dengan dokumentasi tampilan aplikasi terbaru.

Versi 2.0.0 merupakan versi User Guide, sedangkan versi aplikasi masih 1.0.0 sesuai konfigurasi app.json.

---

**CORTE BARBERSHOP**

Kelompok 2 — Kelas A

Pemrograman Mobile — 2026