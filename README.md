# Tugas 11 - Front End Dasar (Vue)

## Identitas
- Nama : Farid Nanda Syauqi
- NIM  : F1D02310050
- Tema data : Menu Kafe (Cafe-Gunsar)

## Cara Menjalankan
1. **Instalasi Dependensi:**
   Buka terminal pada direktori utama proyek (`Cafe-Gunsar`), lalu jalankan perintah berikut untuk mengunduh seluruh paket yang dibutuhkan (`vue`, `vue-router`, dan `vite`):
   ```bash
   npm install
   ```

2. **Menjalankan Server Pengembangan:**
   Jalankan perintah berikut untuk menyalakan server pengembangan lokal:
   ```bash
   npm run dev
   ```

3. **Alamat yang Dibuka:**
   Buka browser dan akses alamat URL lokal yang ditampilkan di terminal, yaitu `http://localhost:5173/` (atau `http://localhost:5174/` jika port 5173 sedang digunakan).

4. **Build Produksi:**
   Untuk mengompilasi proyek menjadi berkas statis siap produksi di dalam folder `dist/`, jalankan perintah:
   ```bash
   npm run build
   ```

## Halaman dan Rute

| Rute | Halaman | Isi |
|------|---------|-----|
| `/` | `DaftarMenuView.vue` | Menampilkan daftar kartu menu kafe (`MenuCard.vue`), kolom pencarian nama menu, filter kategori (`Semua`, `Makanan`, `Minuman`, `Camilan`), tombol urutkan harga tertinggi, serta tombol hapus dengan dialog konfirmasi. |
| `/tambah` | `TambahMenuView.vue` | Menampilkan daftar ringkas seluruh menu yang ada beserta formulir input (`FormMenu.vue`) dengan validasi untuk menambahkan data menu baru ke `store.js`. |
| `/tentang` | `TentangView.vue` | Menampilkan deskripsi singkat aplikasi serta profil kafe (`InfoCafe.vue`) yang memuat informasi tahun berdiri dan total jumlah menu secara reaktif. |
| `/menu/:id` | `DetailMenuView.vue` | Menampilkan rincian satu item menu berdasarkan parameter `:id` pada URL (nama menu, kategori, status ketersediaan, dan harga dalam format Rupiah) beserta tombol menuju halaman edit. |
| `/menu/:id/edit` | `EditMenuView.vue` | Menampilkan formulir yang terisi otomatis dengan data menu terpilih menggunakan komponen `FormMenu.vue` untuk memperbarui informasi menu. |
| `/:pathMatch(.*)*` | `NotFoundView.vue` | Halaman kesalahan 404 yang menangani rute tidak dikenal dan menyediakan tautan untuk kembali ke halaman utama daftar menu. |

## Pengujian

1. **Perpindahan Halaman melalui Navbar (`pindah_halaman.png`)**
   ![Perpindahan Halaman](screenshot/pindah_halaman.png)
   Menunjukkan navigasi antarhalaman melalui navbar **Cafe-Gunsar** menggunakan `RouterLink` berjalan lancar tanpa memuat ulang seluruh halaman browser.

2. **Halaman Detail Menu (`detail.png`)**
   ![Halaman Detail Menu](screenshot/detail.png)
   Menampilkan detail lengkap menu berdasarkan parameter `:id` yang dipilih beserta kategori, badge status ketersediaan, format harga Rupiah, dan tombol **Edit Menu**.

3. **Halaman Detail Menu Tidak Ditemukan (`detail_tidak_ada.png`)**
   ![Detail Menu Tidak Ada](screenshot/detail_tidak_ada.png)
   Menampilkan pesan *"Menu tidak ditemukan."* beserta tautan kembali ke daftar menu ketika pengguna mengakses ID menu yang tidak ada atau sudah dihapus.

4. **Halaman 404 Not Found (`not_found.png`)**
   ![Halaman Not Found](screenshot/not_found.png)
   Menampilkan halaman kesalahan 404 beserta keterangan jalur URL yang salah saat pengguna mengakses rute yang tidak terdaftar di router.

5. **Proses Build Produksi (`build.png`)**
   ![Proses Build](screenshot/build.png)
   Menunjukkan perintah `npm run build` berhasil mengompilasi seluruh komponen aplikasi tanpa error ke dalam folder `dist/`.

## Deklarasi Penggunaan AI

| Bagian | Alat AI | Dipakai untuk apa | Cara saya memeriksa hasilnya |
|--------|---------|-------------------|------------------------------|
| `src/store.js` (`menuAwal`) | Gemini | Membantu membuat 6 data contoh menu kafe beserta field (`id`, `nama`, `kategori`, `harga`, `tersedia`) | Memeriksa struktur objek, tipe data tiap field, serta memastikan setiap item memiliki `id` unik dan tampil pada halaman daftar menu |
| `src/router/index.js` | - | - | - |
| `src/App.vue` | - | - | - |
| `src/views/DaftarMenuView.vue` | - | - | - |
| `src/views/TambahMenuView.vue` | - | - | - |
| `src/views/DetailMenuView.vue` | - | - | - |
| `src/views/EditMenuView.vue` | - | - | - |
| `src/views/TentangView.vue` | - | - | - |
| `src/views/NotFoundView.vue` | - | - | - |

## Kesimpulan & Kendala

1. **Perbedaan `RouterLink` dengan `<a href>` biasa:**
   Tag `<a href>` standar memicu permintaan HTTP penuh ke server dan melakukan *full page reload*, sehingga *state* JavaScript di memori (`store.js`) akan tereset ke kondisi awal. Sebaliknya, `RouterLink` menangani navigasi di sisi klien (*client-side routing*) menggunakan History API tanpa memuat ulang halaman dan hanya mengganti komponen di dalam `<RouterView />`, sehingga perpindahan halaman berlangsung cepat serta perubahan data (tambah, edit, hapus) tetap terjaga.

2. **Mengapa `route.params.id` perlu diubah menjadi angka sebelum dibandingkan dengan `id` di data:**
   Parameter rute yang dibaca dari URL melalui `route.params.id` selalu bertipe data **String** (misalnya `"1"`), sedangkan properti `id` pada objek menu di `store.js` bertipe **Number** (misalnya `1`). Karena perbandingan ketat (`===`) memeriksa kesamaan nilai sekaligus tipe data (`"1" === 1` bernilai `false`), nilai `route.params.id` harus dikonversi menjadi angka terlebih dahulu dengan `Number(route.params.id)` agar pencarian dengan `.find()` dapat menemukan item yang sesuai.

3. **Kendala dan Solusi:**
   - **Kendala:** Saat menjalankan `npm run dev` pertama kali, muncul galat `Failed to resolve import "vue-router"`, kesalahan jalur impor `../views/DaftarMenuView.vue/index.js`, serta galat *Single File Component* karena beberapa file view yang baru dibuat masih kosong.
   - **Solusi:** Menginstal pustaka `vue-router` melalui `npm install vue-router`, memperbaiki jalur impor menjadi `../views/DaftarMenuView.vue` di `src/router/index.js`, serta memastikan seluruh file `.vue` telah memiliki blok `<template>` dan tersimpan sebelum server dijalankan.