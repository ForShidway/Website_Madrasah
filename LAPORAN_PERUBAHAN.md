# Laporan Perubahan dan Implementasi Fitur

Dokumen ini merangkum semua perubahan, perbaikan, dan penambahan fitur yang telah diimplementasikan pada sistem.

---

## 1. Masalah yang Diidentifikasi

Berdasarkan analisis, ada dua masalah utama yang perlu diselesaikan:

1.  **Gambar Rusak (404 Not Found):** Gambar yang di-upload untuk data **Guru** dan **Berita** tidak muncul di halaman web. Log menunjukkan error `404 Not Found`, yang berarti file gambar tidak ada di server meskipun path-nya tersimpan di database.
2.  **Tidak Ada Kontrol PPDB:** Sistem Pendaftaran Peserta Didik Baru (PPDB) selalu dalam keadaan "terbuka". Tidak ada mekanisme bagi Admin untuk menonaktifkan pendaftaran saat periode PPDB telah berakhir, yang dapat menyebabkan kebingungan dan masuknya data di luar jadwal.

---

## 2. Solusi dan Implementasi

Berikut adalah rincian solusi yang telah diimplementasikan untuk kedua masalah tersebut.

### A. Perbaikan Fitur Upload Gambar

Tujuannya adalah untuk memperbaiki proses upload gambar yang rusak dan membuatnya lebih konsisten dan andal.

#### Proses Sebelum Perbaikan:
- Logika upload file tersebar di dua tempat berbeda: satu di dalam API Guru (`/api/guru`) dan satu lagi di API khusus upload (`/api/upload`).
- Logika di API Guru ternyata tidak berhasil menyimpan file ke disk, menyebabkan semua gambar guru gagal di-upload.
- Ketidakkonsistenan ini membuat sistem sulit dirawat dan rentan error.

#### Proses Sesudah Perbaikan (Tersentralisasi):
- Semua proses upload file (baik untuk Guru maupun Berita) kini ditangani oleh **satu endpoint terpusat**, yaitu `/api/upload`.
- Alur upload menjadi standar:
    1.  Form (Tambah Guru/Berita) mengirim file gambar ke `/api/upload`.
    2.  `/api/upload` menyimpan file di direktori `public/uploads` dan mengembalikan URL publik dari gambar tersebut.
    3.  Form kemudian menyimpan URL gambar ini bersama data lainnya (nama guru, judul berita, dll.) ke database melalui API masing-masing (`/api/guru` atau `/api/berita`).
- Logika untuk menghapus gambar lama saat gambar baru di-upload juga telah ditambahkan pada proses update data Guru.

#### Perubahan Kode Terkait:

- **`src/components/admin/pages/TambahGuruAdmin.tsx` (File Diubah):**
    - **Fungsi:** Logika form tambah/edit guru diubah total. Sekarang ia mengirim file ke `/api/upload` terlebih dahulu, baru kemudian mengirim data lengkap (termasuk URL gambar) dalam format JSON ke `/api/guru`.
- **`app/api/guru/route.ts` (File Diubah):**
    - **Fungsi:** Logika `POST` (tambah guru) disederhanakan. Kini ia hanya menerima data JSON dan tidak lagi memproses file.
- **`app/api/guru/[id]/route.ts` (File Diubah):**
    - **Fungsi:** Logika `PUT` (update guru) juga diubah untuk hanya menerima JSON. Ditambahkan juga fungsi untuk menghapus file gambar lama dari server jika ada gambar baru yang di-upload.
- **`app/api/upload/route.ts` (File Diubah):**
    - **Fungsi:** Ditambahkan logging error yang lebih spesifik untuk mendeteksi jika ada kegagalan saat penulisan file, demi mempermudah debugging di masa depan.

---

### B. Implementasi Saklar Aktif/Nonaktif PPDB

Tujuannya adalah memberikan Admin kontrol penuh untuk membuka dan menutup alur pendaftaran siswa baru.

#### Proses Sebelum Implementasi:
- Semua halaman terkait PPDB (registrasi, login siswa, formulir) selalu dapat diakses.
- Tidak ada cara untuk memblokir akses pengguna saat periode pendaftaran ditutup.

#### Proses Sesudah Implementasi:
- Admin kini memiliki "saklar" utama untuk mengontrol status PPDB.
- **Jika PPDB Ditutup:**
    - Pengguna tidak bisa mengakses halaman registrasi dan login calon siswa.
    - Semua halaman dasbor calon siswa (`/calonsiswa/*`) diblokir.
    - Pengguna yang mencoba mengakses akan secara otomatis dialihkan ke halaman informasi PPDB yang menampilkan pesan "Pendaftaran Ditutup".
- **Jika PPDB Dibuka:**
    - Semua fungsionalitas PPDB berjalan seperti biasa.

#### Perubahan dan Penambahan Kode Terkait:

- **File Baru:**
    - **`prisma/schema.prisma` (Struktur Database Diubah):**
        - **Fungsi:** Menambahkan tabel baru `PengaturanPpdb` yang hanya berisi satu baris untuk menyimpan status global PPDB (`DIBUKA` atau `DITUTUP`).
    - **`prisma/seed.ts` (File Inisialisasi Data Diubah):**
        - **Fungsi:** Menambahkan logika untuk membuat data pengaturan PPDB dengan status default `DITUTUP` saat database pertama kali diinisialisasi.
    - **`app/api/ppdb-settings/route.ts` (File Baru):**
        - **Fungsi:** API khusus untuk mengambil (`GET`) dan memperbarui (`PUT`) status PPDB. Endpoint `PUT` dilindungi dan hanya bisa diakses oleh Admin.
    - **`app/admin/pengaturan-ppdb/page.tsx` (File Baru):**
        - **Fungsi:** Halaman admin baru yang dapat diakses dari menu, berfungsi sebagai antarmuka (UI) untuk "saklar" PPDB.
    - **`src/components/admin/pages/PengaturanPpdbAdmin.tsx` (File Baru):**
        - **Fungsi:** Komponen yang berisi logika dan tampilan untuk halaman "Pengaturan PPDB", termasuk tombol untuk mengubah status.

- **File yang Dimodifikasi:**
    - **`middleware.ts` (File Diubah):**
        - **Fungsi:** Ini adalah inti dari fitur saklar. Middleware kini menjadi "penjaga gerbang" yang pertama kali memeriksa status PPDB. Jika statusnya `DITUTUP`, ia akan langsung memblokir dan mengalihkan pengguna dari halaman-halaman terkait PPDB.
    - **`app/register/page.tsx` (File Diubah):**
        - **Fungsi:** Halaman registrasi kini memeriksa status PPDB. Jika ditutup, form pendaftaran akan disembunyikan dan diganti dengan pesan "Pendaftaran Ditutup".
    - **`app/logincalon/page.tsx` (File Diubah):**
        - **Fungsi:** Halaman login calon siswa juga memeriksa status PPDB. Jika ditutup, form login akan disembunyikan dan diganti pesan "Pendaftaran Ditutup".
    - **`src/components/guest/pages/Ppdb.tsx` (File Diubah):**
        - **Fungsi:** Halaman informasi publik PPDB kini dinamis. Tombol "Daftar Sekarang" akan muncul atau hilang sesuai dengan status PPDB yang aktif.

---

## 3. Instruksi Wajib untuk Anda

Agar semua fitur baru ini berfungsi, Anda perlu menjalankan dua perintah berikut di terminal proyek Anda (cukup satu kali):

1.  **Untuk memperbarui struktur database Anda:**
    ```bash
    npx prisma migrate dev --name add_ppdb_setting
    ```

2.  **Untuk membuat data pengaturan default:**
    ```bash
    npx prisma db seed
    ```

---

## 4. Kesimpulan

Sistem Anda kini telah ditingkatkan secara signifikan. Masalah gambar rusak telah diatasi dengan merapikan alur upload, dan yang terpenting, Anda sekarang memiliki kontrol penuh atas siklus pendaftaran siswa baru melalui fitur saklar PPDB yang aman dan terpusat.
