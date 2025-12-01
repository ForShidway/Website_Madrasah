Berikut adalah daftar halaman yang dapat diakses oleh admin beserta ringkasan fungsinya:

1.  **Akun (`/admin/akun`)**
    *   **Fungsi:** Mengelola akun pengguna sistem.
    *   **Fitur:**
        *   Melihat daftar semua pengguna (nama, email, peran, status, login terakhir).
        *   Menambah pengguna baru dengan peran (Admin, Staff, User).
        *   Menghapus pengguna.
        *   Mengaktifkan atau menonaktifkan akun pengguna.
        *   Mencari pengguna berdasarkan nama atau email dan memfilter berdasarkan peran.
        *   Menampilkan statistik jumlah total pengguna, admin, staf, dan pengguna aktif.

2.  **Berita (`/admin/berita`)**
    *   **Fungsi:** Mengelola artikel berita dan pengumuman sekolah.
    *   **Fitur:**
        *   Melihat daftar artikel berita dengan gambar, judul, cuplikan konten, dan tanggal publikasi.
        *   Menambah artikel berita baru melalui halaman terpisah (`/admin/berita/tambah`).
        *   Mengedit artikel berita yang ada melalui halaman terpisah (`/admin/berita/edit/[id]`).
        *   Menghapus artikel berita.
        *   Daftar berita ditampilkan dalam format paginasi.

3.  **Dashboard (`/admin/dashboard`)**
    *   **Fungsi:** Memberikan gambaran umum tentang aktivitas sekolah.
    *   **Fitur:**
        *   Menampilkan statistik kunci seperti jumlah total pendaftar siswa, pengguna, guru, dan berita.
        *   Menyediakan tautan cepat untuk menambah guru baru dan membuat berita baru.
        *   Menampilkan daftar pendaftar siswa terbaru beserta status pendaftaran mereka.
        *   Menampilkan ringkasan jumlah pendaftar berdasarkan status (Pending, Diterima, Ditolak).
        *   Menampilkan daftar artikel berita terbaru.

4.  **Guru (`/admin/guru`)**
    *   **Fungsi:** Mengelola data guru dan tenaga pengajar.
    *   **Fitur:**
        *   Melihat daftar guru dengan foto, nama lengkap, dan mata pelajaran yang diajar.
        *   Menambah data guru baru melalui halaman terpisah (`/admin/guru/tambah`).
        *   Mengedit data guru yang ada melalui halaman terpisah (`/admin/guru/edit/[id]`).
        *   Menghapus data guru.
        *   Daftar guru ditampilkan dalam format paginasi.

5.  **Pengaturan PPDB (`/admin/pengaturan-ppdb`)**
    *   **Fungsi:** Mengelola sistem Penerimaan Peserta Didik Baru (PPDB) online.
    *   **Fitur:**
        *   Melihat status sistem PPDB saat ini ("DIBUKA" atau "DITUTUP").
        *   Membuka atau menutup sistem PPDB. Saat ditutup, semua halaman PPDB tidak dapat diakses oleh publik.

6.  **Profil Sekolah (`/admin/profil-sekolah`)**
    *   **Fungsi:** Mengelola informasi profil sekolah.
    *   **Fitur:**
        *   Mengedit nama sekolah, informasi umum, visi, dan misi.
        *   Menggunakan editor teks kaya untuk memudahkan pemformatan.
        *   Menyimpan perubahan profil sekolah. *(Fungsi simpan saat ini hanya menampilkan data di konsol)*

7.  **Tentang Sekolah (`/admin/tentang-sekolah`)**
    *   **Fungsi:** Mengelola halaman "Tentang Sekolah".
    *   **Fitur:**
        *   Mengedit sejarah sekolah menggunakan editor teks kaya.
        *   Mengunggah foto sekolah baru.
        *   Menyimpan perubahan informasi "Tentang Sekolah".
        *   Memeriksa otentikasi untuk memastikan hanya admin yang dapat mengakses halaman ini.

8.  **Users (`/admin/users`)**
    *   **Fungsi:** Mengelola akun pengguna sistem. Halaman ini tampaknya merupakan duplikat dari halaman **Akun (`/admin/akun`)** dan memiliki fungsionalitas yang sama.

9.  **Visi & Misi (`/admin/visi-misi`)**
    *   **Fungsi:** Mengelola visi dan misi sekolah.
    *   **Fitur:**
        *   Mengedit visi dan misi sekolah menggunakan editor teks kaya.
        *   Menyimpan perubahan visi dan misi.
        *   Memeriksa otentikasi untuk memastikan hanya admin yang dapat mengakses halaman ini.