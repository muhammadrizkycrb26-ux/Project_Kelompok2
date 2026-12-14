# USER GUIDE
# CORTE BARBERSHOP

**Versi Panduan:** 1.0.0  
**Versi Aplikasi:** 1.0.0  
**Tanggal:** 13 Desember 2026  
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
    - [Registrasi Akun](#31-registrasi-akun)
    - [Login Akun](#32-login-dengan-email-dan-kata-sandi)
    - [Login Akun Menggunakan Google](#33-login-dan-registrasi-dengan-google)
    - [Forgot Password](#34-lupa-kata-sandi)
4. [Panduan Penggunaan Fitur](#4-panduan-penggunaan-fitur)
   - [Beranda](#41-home)
   - [Kelola Layanan](#410-kelola-layanan)
   - [Admin](#411-logout-admin)
   - [Layanan Booking](#42-booking-layanan)
5. [Troubleshooting](#5-troubleshooting)
6. [FAQ](#6-faq)
7. [Changelog](#7-changelog)

---

# 1. Pengantar

Corte Barbershop merupakan aplikasi mobile yang dikembangkan untuk memudahkan pelanggan dalam mengakses layanan barbershop dan membeli produk perawatan rambut. Aplikasi ini menyediakan informasi layanan, harga, deskripsi, serta jadwal booking yang dapat dipilih pelanggan sesuai ketersediaan waktu.

Selain layanan booking, Corte Barbershop menyediakan fitur Shop yang memungkinkan pelanggan melihat katalog produk, mengetahui harga dan stok, menambahkan produk ke keranjang, serta membuat pesanan. Pelanggan juga dapat memantau riwayat booking dan pembelian produk melalui halaman Pesanan.

Aplikasi ini dilengkapi dengan sistem rekomendasi berbasis Artificial Intelligence (AI) yang membantu memberikan rekomendasi layanan dan produk berdasarkan pola interaksi pelanggan. Pengelolaan data aplikasi dilakukan oleh admin melalui dashboard khusus yang menyediakan fitur pengelolaan pesanan, produk, dan layanan.

**Pengguna panduan:**
- Pelanggan yang ingin melakukan booking layanan dan membeli produk Corte Barbershop.
- Admin yang bertugas mengelola pesanan, katalog produk, dan layanan barbershop.

# 2. Cara Instalasi

**Prasyarat:**
- Perangkat smartphone Android.
- File APK Corte Barbershop yang disediakan oleh kelompok pengembang.
- Koneksi internet.
- Ruang penyimpanan perangkat yang mencukupi.

**Langkah instalasi:**

1. Buka tautan unduhan APK yang diberikan oleh kelompok pengembang.
2. Unduh file APK [Corte Barbershop.](n)
3. Buka file APK melalui perangkat Android.
4. Jika muncul permintaan izin instalasi dari sumber tidak dikenal, izinkan instalasi untuk sumber tersebut.
5. Ketuk tombol **Instal**.
6. Tunggu hingga proses instalasi selesai.
7. Ketuk **Buka** untuk menjalankan aplikasi.

**Hasil:** Aplikasi Corte Barbershop terpasang pada perangkat Android dan dapat dibuka untuk digunakan.

###

# 3. Akun dan Peran

Corte Barbershop memiliki dua jenis peran pengguna dengan hak akses yang berbeda.

| Peran | Cara Memperoleh Akun | Hak Penggunaan |
|---|---|---|
| Pelanggan | Registrasi melalui aplikasi atau Google | Home, Booking, Shop, Pesanan, Profil, dan rekomendasi AI |
| Admin | Akun admin yang disediakan dan diberikan hak akses oleh pengelola | Dashboard Admin, pengelolaan pesanan, produk, dan layanan |

## 3.1 Registrasi Akun

**Tujuan:** Membuat akun pelanggan agar dapat menggunakan layanan Corte Barbershop.

**Prasyarat:** Memiliki alamat email aktif, nomor HP, dan koneksi internet.

Langkah-langkah:

1. Buka aplikasi Corte Barbershop.
2. Pada halaman login, ketuk **Daftar sekarang**.
3. Isi kolom **Nama Lengkap**.
4. Masukkan alamat **Email**.
5. Masukkan **Nomor HP**.
6. Buat **Kata Sandi**.
7. Masukkan kembali kata sandi pada kolom konfirmasi.
8. Ketuk **Buat Akun**.
9. Tunggu hingga proses registrasi berhasil.
10. Setelah berhasil, aplikasi akan mengarahkan pengguna kembali ke halaman login.

**Ketentuan kata sandi:** Minimal 8 karakter dan harus mengandung huruf besar, huruf kecil, serta angka.

**Hasil:** Akun pelanggan berhasil dibuat dan dapat digunakan untuk masuk ke aplikasi.

**Bila gagal:** Periksa kembali kelengkapan data, format email, nomor HP, dan ketentuan kata sandi.

## 3.2 Login dengan Email dan Kata Sandi

**Prasyarat:** Memiliki akun Corte Barbershop yang sudah terdaftar.

Langkah-langkah:

1. Buka aplikasi Corte Barbershop.
2. Masukkan alamat email yang telah didaftarkan.
3. Masukkan kata sandi.
4. Ketuk **Masuk**.
5. Tunggu hingga proses autentikasi selesai.

**Hasil:**
- Pelanggan diarahkan ke halaman Home.
- Admin diarahkan ke Dashboard Admin berdasarkan hak akses akun.

**Bila gagal:** Periksa kembali alamat email, kata sandi, dan koneksi internet.

## 3.3 Login dan Registrasi dengan Google

Corte Barbershop menyediakan autentikasi menggunakan akun Google.

Langkah-langkah:

1. Buka halaman login atau registrasi.
2. Ketuk **Masuk dengan Google** atau **Daftar dengan Google**.
3. Pilih akun Google yang ingin digunakan.
4. Ikuti proses autentikasi.
5. Tunggu hingga aplikasi kembali terbuka.

**Hasil:** Pengguna berhasil masuk menggunakan akun Google.

**Bila gagal:** Periksa koneksi internet dan ulangi proses autentikasi.

## 3.4 Lupa Kata Sandi

**Tujuan:** Membantu pengguna melakukan pemulihan kata sandi akun.

Langkah-langkah:

1. Buka halaman Login.
2. Ketuk **Lupa kata sandi?**.
3. Masukkan alamat email yang digunakan untuk mendaftar.
4. Ketuk **Kirim tautan reset**.
5. Periksa kotak masuk email, termasuk folder spam.
6. Buka tautan pemulihan kata sandi yang dikirimkan.

**Hasil:** Pengguna menerima tautan untuk membuat kata sandi baru apabila alamat email tersebut terdaftar.

---

# 4. Panduan Penggunaan Fitur

## A. Fitur Pelanggan

### 4.1 Home

**Tujuan:** Menampilkan informasi utama Corte Barbershop serta memberikan akses menuju layanan aplikasi.

Langkah-langkah:

1. Login menggunakan akun pelanggan.
2. Aplikasi akan menampilkan halaman **Home**.
3. Perhatikan informasi pengenalan Corte Barbershop.
4. Lihat informasi jam operasional, yaitu setiap hari pukul 09.00–21.00.
5. Gulir halaman untuk melihat katalog layanan.
6. Gunakan kolom pencarian untuk mencari layanan tertentu.
7. Pilih kategori layanan seperti Haircut, Treatment, Coloring, atau Styling.
8. Ketuk layanan untuk melanjutkan ke halaman Booking.
9. Gunakan tombol belanja untuk menuju halaman Shop.

**Hasil:** Pengguna dapat melihat informasi barbershop, katalog layanan, dan akses menuju fitur lainnya.

Pada halaman Home juga tersedia bagian rekomendasi layanan dan produk berbasis AI yang akan dijelaskan pada bagian 4.6.

**Dokumentasi tampilan:**

![Tampilan Home](dokumentasi/home.gif)

### 4.2 Booking Layanan

**Tujuan:** Memudahkan pelanggan melakukan pemesanan jadwal layanan barbershop.

**Prasyarat:** Sudah login dan memiliki koneksi internet.

Langkah-langkah:

1. Ketuk menu **Booking**.
2. Isi nama pelanggan pada bagian data pelanggan.
3. Pilih layanan yang ingin dipesan.
4. Perhatikan deskripsi dan harga layanan.
5. Jika layanan memiliki variasi harga, pilih panjang rambut:
   - Pendek.
   - Medium.
6. Pilih tanggal kunjungan yang tersedia.
7. Pilih jam booking yang masih tersedia.
8. Periksa kembali ringkasan booking.
9. Pastikan nama, layanan, tanggal, jam, dan harga sudah benar.
10. Ketuk **Konfirmasi Booking**.
11. Pada dialog konfirmasi, pilih **Konfirmasi** untuk menyimpan booking.

**Hasil:** Booking berhasil disimpan ke database dan mendapatkan ID Booking. Pesanan tersebut dapat dilihat melalui menu Pesanan.

**Ketentuan booking:**
- Tanggal booking tersedia untuk tujuh hari ke depan, termasuk hari ini.
- Jam operasional adalah 09.00–21.00.
- Pilihan waktu tersedia dalam interval 30 menit.
- Estimasi durasi setiap layanan menggunakan 60 menit untuk kebutuhan simulasi aplikasi.
- Slot yang sudah dipesan pelanggan lain tidak dapat dipilih kembali.

**Bila gagal:** Jika jadwal sudah diambil pelanggan lain, pilih jam alternatif yang masih tersedia. Pastikan koneksi internet berfungsi sebelum mengulangi proses booking.

**Dokumentasi tampilan:**

![Tampilan Booking](dokumentasi/booking.gif)

### 4.3 Shop

**Tujuan:** Memudahkan pelanggan melihat dan membeli produk perawatan rambut yang tersedia di Corte Barbershop.

Langkah-langkah:

1. Ketuk menu **Shop**.
2. Lihat katalog produk yang tersedia.
3. Gunakan kolom pencarian untuk menemukan produk.
4. Pilih kategori produk:
   - Semua.
   - Styling.
   - Perawatan.
5. Periksa nama, deskripsi, harga, dan stok produk.
6. Ketuk tombol **+ Keranjang** untuk menambahkan produk.
7. Ketuk ikon keranjang untuk melihat produk yang dipilih.
8. Atur jumlah produk menggunakan tombol tambah (+) atau kurang (−).
9. Periksa subtotal belanja.
10. Ketuk **Lanjut Checkout**.
11. Periksa kembali ringkasan pesanan.
12. Pilih metode pembayaran:
    - Transfer Bank.
    - E-Wallet.
    - Debit.
13. Ketuk **Konfirmasi Pesanan**.

**Hasil:** Pesanan produk berhasil dibuat dan tersimpan di database. Stok produk akan diperbarui sesuai jumlah pembelian.

**Ketentuan:**
- Jumlah pembelian tidak dapat melebihi stok tersedia.
- Produk yang stoknya habis tidak dapat ditambahkan ke keranjang.
- Ongkos kirim belum dihitung.
- Metode pembayaran masih berupa simulasi pencatatan dan belum terhubung dengan payment gateway.

**Bila gagal:** Periksa stok produk dan koneksi internet. Jika stok berubah ketika checkout, sesuaikan kembali jumlah produk.

**Dokumentasi tampilan:**

![Tampilan Shop](dokumentasi/shop.gif)

### 4.4 Pesanan

**Tujuan:** Memudahkan pelanggan memantau riwayat booking layanan dan pembelian produk.

Langkah-langkah:

1. Ketuk menu **Pesanan**.
2. Periksa ringkasan jumlah pesanan.
3. Lihat jumlah pesanan yang masih menunggu proses.
4. Lihat jumlah pesanan yang sudah selesai.
5. Periksa bagian Booking Terbaru jika tersedia.
6. Gulir ke bagian Riwayat Pesanan.
7. Pilih filter:
   - Semua.
   - Booking.
   - Produk.
8. Ketuk atau lihat kartu pesanan untuk mengetahui informasi pesanan.
9. Perhatikan status pesanan yang ditampilkan.

**Status pesanan:**

| Status | Keterangan |
|---|---|
| Menunggu Proses | Pesanan telah dibuat dan menunggu penanganan admin |
| Sedang Dikirim | Pesanan produk sedang dalam proses pengiriman |
| Selesai | Pesanan telah diselesaikan |
| Batal | Pesanan telah dibatalkan |

**Membatalkan pesanan:**

1. Cari pesanan yang ingin dibatalkan.
2. Pastikan status masih **Menunggu Proses**.
3. Ketuk **Batalkan**.
4. Konfirmasi pembatalan pada dialog.
5. Periksa perubahan status pesanan.

**Catatan:** Pelanggan hanya dapat membatalkan pesanan ketika statusnya masih Menunggu Proses.

Untuk memperbarui informasi pesanan, tarik layar ke bawah untuk melakukan refresh.

**Hasil:** Riwayat booking dan pembelian produk dapat dipantau melalui satu halaman.

**Dokumentasi tampilan:**

![Tampilan Pesanan](dokumentasi/pesanan.gif)

### 4.5 Profil

**Tujuan:** Menampilkan dan mengelola informasi akun pelanggan serta preferensi aplikasi.

Langkah-langkah:

1. Ketuk menu **Profil**.
2. Periksa informasi nama, nomor HP, dan email yang ditampilkan.
3. Ketuk **Edit Profil** untuk memperbarui informasi.
4. Ubah nama lengkap jika diperlukan.
5. Ubah nomor HP jika diperlukan.
6. Ketuk **Simpan**.
7. Tunggu hingga informasi berhasil diperbarui.

**Pengaturan aplikasi:**

Pada bagian Pengaturan, pengguna dapat membuka Preferensi Aplikasi.

Pengaturan yang tersedia meliputi:
- Notifikasi.
- Mode gelap.

Pengguna juga dapat melihat informasi aplikasi melalui menu **Tentang Aplikasi**.

**Keluar dari akun:**

1. Ketuk tombol **Logout**.
2. Periksa dialog konfirmasi.
3. Ketuk **Ya, Logout**.
4. Aplikasi akan kembali ke halaman Login.

**Catatan:** Pengaturan preferensi yang tersedia masih bersifat lokal dan belum tersimpan secara permanen.

**Hasil:** Pengguna dapat melihat informasi akun, mengubah nama dan nomor HP, serta mengakses pengaturan aplikasi.

**Dokumentasi tampilan:**

![Tampilan Profil](dokumentasi/profil.gif)

### 4.6 Rekomendasi AI

**Tujuan:** Memberikan rekomendasi layanan dan produk perawatan rambut berdasarkan pola interaksi pelanggan.

Fitur rekomendasi AI tersedia pada halaman Home dengan judul **Rekomendasi Untuk Kamu**.

Sistem menggunakan model rekomendasi Collaborative Filtering berbasis TensorFlow Lite (TFLite), dengan mekanisme fallback apabila model tidak dapat memberikan hasil.

**Cara menggunakan:**

1. Login menggunakan akun pelanggan.
2. Buka halaman **Home**.
3. Gulir halaman hingga menemukan bagian **Rekomendasi Untuk Kamu**.
4. Tunggu hingga proses pemuatan rekomendasi selesai.
5. Periksa daftar layanan dan produk yang direkomendasikan.
6. Ketuk rekomendasi layanan untuk menuju halaman Booking.
7. Ketuk rekomendasi produk untuk menuju halaman Shop.

**Cara kerja rekomendasi:**

- Sistem menggunakan model Collaborative Filtering untuk memberikan rekomendasi berdasarkan pola pelanggan serupa.
- Riwayat booking dan pembelian produk digunakan untuk menentukan item yang sudah pernah dicoba.
- Pesanan berstatus Batal tidak dihitung sebagai riwayat interaksi rekomendasi.
- Rekomendasi hanya menampilkan item yang masih tersedia dalam katalog.
- Jika akun belum dikenali oleh model atau model tidak berhasil dimuat, sistem menggunakan rekomendasi katalog sebagai fallback.

**Sumber rekomendasi:**

| Sumber | Keterangan |
|---|---|
| TFLite | Rekomendasi berdasarkan prediksi model AI |
| Populer | Rekomendasi berdasarkan urutan katalog dan penanda produk populer |
| Campuran | Gabungan hasil model AI dan rekomendasi katalog |


**Catatan penting:**
- Rekomendasi AI ditampilkan secara otomatis pada Home, bukan melalui chatbot.
- Inferensi TFLite berjalan pada aplikasi native Android yang mendukung modul tersebut.
- Expo Go dan versi web menggunakan mekanisme fallback JavaScript.
- Rekomendasi merupakan saran sistem, bukan jaminan bahwa suatu layanan atau produk pasti sesuai dengan kebutuhan pelanggan.

**Bila gagal:** Jika rekomendasi belum muncul, tunggu proses pemuatan katalog. Jika muncul informasi fallback, sistem tetap dapat memberikan rekomendasi berdasarkan katalog yang tersedia.

---

## B. Fitur Admin

Admin memiliki halaman khusus untuk mengelola pesanan, produk, dan layanan. Halaman ini hanya dapat diakses menggunakan akun dengan hak akses admin.

### 4.7 Dashboard Admin

**Tujuan:** Memantau aktivitas dan ringkasan operasional Corte Barbershop.

Langkah-langkah:

1. Login menggunakan akun admin.
2. Setelah autentikasi berhasil, aplikasi mengarahkan pengguna ke **Dashboard Admin**.
3. Periksa bagian Ringkasan.
4. Perhatikan informasi jumlah booking, pesanan produk, pesanan yang perlu diproses, dan pendapatan.
5. Periksa bagian Stok Menipis.
6. Gunakan tombol **Segarkan Data** untuk memperbarui informasi.

**Informasi yang ditampilkan:**
- Ringkasan pendapatan dari pesanan berstatus Selesai.
- Jumlah booking.
- Jumlah pesanan produk.
- Jumlah pesanan yang menunggu proses.
- Informasi produk dengan stok menipis.

**Hasil:** Admin dapat melihat ringkasan aktivitas dan mengetahui pesanan maupun stok yang memerlukan perhatian.

### 4.8 Kelola Pesanan

**Tujuan:** Mengelola booking layanan dan pesanan produk pelanggan.

Langkah-langkah:

1. Buka Dashboard Admin.
2. Pilih tab **Pesanan**.
3. Periksa daftar pesanan pelanggan.
4. Gunakan filter status untuk mencari pesanan tertentu:
   - Semua.
   - Menunggu Proses.
   - Sedang Dikirim.
   - Selesai.
   - Batal.
5. Periksa informasi pesanan.
6. Pilih tindakan yang sesuai.

**Pengelolaan status:**

Untuk booking layanan:
1. Cari booking yang masih Menunggu Proses.
2. Periksa informasi layanan dan pelanggan.
3. Ketuk **Tandai Selesai** setelah layanan selesai dilakukan.

Untuk pesanan produk:
1. Cari pesanan produk yang masih Menunggu Proses.
2. Ketuk **Kirim Pesanan** ketika pesanan mulai dikirim.
3. Setelah pesanan selesai, ketuk **Tandai Selesai**.

Admin juga dapat membatalkan pesanan melalui tindakan **Batalkan** dan mengonfirmasi perubahan pada dialog yang muncul.

**Hasil:** Status pesanan diperbarui dan perubahan tersimpan pada database.

### 4.9 Kelola Produk

**Tujuan:** Mengelola katalog produk yang tersedia pada halaman Shop.

Langkah-langkah:

1. Buka Dashboard Admin.
2. Pilih tab **Produk**.
3. Periksa daftar produk yang tersedia.
4. Untuk menambahkan produk, ketuk **+ Tambah Produk**.
5. Lengkapi informasi produk pada formulir.
6. Simpan produk.
7. Untuk memperbarui produk, pilih produk kemudian ketuk **Edit**.
8. Ubah informasi yang diperlukan.
9. Simpan perubahan.
10. Untuk menghapus produk, ketuk **Hapus** pada produk terkait.
11. Konfirmasi tindakan penghapusan.

**Hasil:** Data produk berhasil ditambahkan, diperbarui, atau dihapus dari katalog.

Perubahan katalog akan ditampilkan pada halaman Shop pelanggan setelah data diperbarui.

### 4.10 Kelola Layanan

**Tujuan:** Mengelola daftar layanan yang tersedia pada Corte Barbershop.

Langkah-langkah:

1. Buka Dashboard Admin.
2. Pilih tab **Layanan**.
3. Periksa daftar layanan.
4. Gunakan kolom pencarian jika ingin menemukan layanan tertentu.
5. Ketuk **+ Tambah Layanan** untuk menambahkan layanan baru.
6. Lengkapi formulir layanan.
7. Simpan data layanan.
8. Untuk memperbarui layanan, pilih layanan dan ketuk **Edit**.
9. Ubah informasi yang diperlukan.
10. Simpan perubahan.
11. Untuk menghapus layanan, ketuk **Hapus**.
12. Konfirmasi penghapusan.

**Hasil:** Informasi layanan berhasil diperbarui dan dapat ditampilkan pada halaman Home serta Booking pelanggan.

### 4.11 Logout Admin

Langkah-langkah:

1. Buka Dashboard Admin.
2. Ketuk **Keluar**.
3. Tunggu hingga proses logout selesai.
4. Aplikasi kembali ke halaman Login.

---

# 5. Troubleshooting

Berikut beberapa kendala yang mungkin terjadi ketika menggunakan aplikasi Corte Barbershop.

| Gejala | Penyebab yang Mungkin | Solusi |
|---|---|---|
| Login gagal | Email atau kata sandi tidak sesuai | Periksa kembali informasi akun |
| Registrasi gagal | Data tidak lengkap atau format tidak sesuai | Periksa seluruh kolom dan ketentuan kata sandi |
| Login Google gagal | Koneksi atau proses autentikasi bermasalah | Periksa koneksi dan ulangi autentikasi |
| Layanan tidak muncul | Data katalog gagal dimuat | Periksa koneksi dan coba segarkan data |
| Booking gagal | Jadwal sudah diambil pelanggan lain | Pilih jadwal lain yang tersedia |
| Produk tidak muncul | Data produk gagal dimuat | Segarkan halaman Shop |
| Produk tidak bisa ditambahkan | Stok habis atau jumlah melebihi stok | Sesuaikan jumlah dengan stok tersedia |
| Checkout gagal | Stok atau koneksi bermasalah | Periksa kembali keranjang dan koneksi |
| Pesanan tidak muncul | Data belum diperbarui | Tarik layar ke bawah untuk refresh |
| AI menggunakan fallback | Akun belum dikenali model atau model tidak tersedia | Periksa APK native dan aset model AI |
| Rekomendasi AI tidak muncul | Katalog belum termuat atau terjadi kesalahan pemuatan | Tunggu pemuatan katalog dan periksa koneksi |
| Dashboard Admin tidak dapat dibuka | Akun tidak memiliki hak akses admin | Gunakan akun yang telah diberikan role admin |
| Perubahan produk gagal | Koneksi atau hak akses bermasalah | Periksa koneksi dan coba kembali |
| Perubahan layanan gagal | Koneksi atau hak akses bermasalah | Periksa pesan kesalahan dan coba kembali |

---

# 6. FAQ

**Apakah Corte Barbershop memerlukan koneksi internet?**

Ya. Koneksi internet diperlukan untuk autentikasi, memuat katalog, melakukan booking, membuat pesanan, dan menyinkronkan data dengan database.

**Apakah Corte Barbershop memiliki fitur AI?**

Ya. Aplikasi memiliki sistem rekomendasi berbasis Collaborative Filtering yang memberikan rekomendasi layanan dan produk pada halaman Home.

**Apakah fitur AI berupa chatbot?**

Tidak. AI pada Corte Barbershop merupakan sistem rekomendasi layanan dan produk, bukan chatbot percakapan.

**Apakah rekomendasi AI muncul secara otomatis?**

Ya. Bagian Rekomendasi Untuk Kamu tersedia pada halaman Home dan sistem akan memproses rekomendasi secara otomatis.

**Apakah AI menggunakan data setiap pelanggan?**

Sistem menggunakan identitas akun dan riwayat booking serta pembelian untuk menentukan item yang sudah pernah dicoba. Apabila akun belum tersedia dalam data pelatihan, sistem menggunakan fallback katalog.

**Apakah pembayaran produk sudah terhubung dengan bank atau e-wallet?**

Belum. Metode Transfer Bank, E-Wallet, dan Debit masih berupa simulasi pencatatan pesanan dan belum terhubung dengan payment gateway.

**Apakah pelanggan dapat membatalkan booking?**

Ya, selama status pesanan masih Menunggu Proses.

**Bagaimana cara admin mengelola produk dan layanan?**

Admin dapat menggunakan Dashboard Admin melalui tab Produk dan Layanan untuk menambahkan, mengubah, dan menghapus data.

**Di mana data aplikasi disimpan?**

Data akun, katalog produk, katalog layanan, booking, dan pesanan dikelola melalui Supabase. Model rekomendasi AI disertakan sebagai aset aplikasi.

**Apakah aplikasi dapat digunakan tanpa Expo Go?**

Ya. Aplikasi didistribusikan dalam bentuk APK Android. Untuk menjalankan model TFLite, gunakan build native yang menyertakan modul AI tersebut.

---

# 7. Changelog

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0.0 | 13 Desember 2026 | Penyusunan panduan penggunaan Corte Barbershop berdasarkan fitur aplikasi yang tersedia pada repository. |