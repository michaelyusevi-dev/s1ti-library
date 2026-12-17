# S1TI Library

Aplikasi perpustakaan sederhana untuk mengelola data buku. Backend dibuat dengan **Laravel (RESTful API + Sanctum)** dan frontend dengan **React**. Proyek ini dikerjakan untuk mata kuliah TC719 Pemrograman Berorientasi Platform.

## Fitur

- Register dan login dengan token (Laravel Sanctum)
- Halaman dashboard dan profil pengguna
- CRUD buku (judul, penulis, gambar sampul)
- Upload gambar buku ke storage Laravel
- Logout yang mencabut token dari database
- Halaman yang dilindungi: pengguna tanpa token diarahkan ke halaman login

## Teknologi

| Bagian | Teknologi |
|---|---|
| Backend | Laravel, Laravel Sanctum |
| Database | MySQL |
| Frontend | React, Vite, React Router, Axios |
| Styling | Tailwind CSS |
| Pengujian API | Postman / Bruno |

## Struktur Folder

```
.
├── s1ti-library-api/   # Backend Laravel
└── S1TI-client/        # Frontend React
```

## Prasyarat

- PHP 8.3 atau lebih baru
- Composer
- Node.js dan npm
- MySQL (XAMPP atau Laragon)

## Cara Menjalankan

### 1. Clone repository

```bash
git clone https://github.com/USERNAME/NAMA-REPO.git
cd NAMA-REPO
```

### 2. Siapkan database

Buat database kosong bernama `laravel_s1ti_api` di MySQL (misalnya lewat phpMyAdmin).

### 3. Jalankan backend

```bash
cd s1ti-library-api
composer install
cp .env.example .env
php artisan key:generate
```

Pastikan bagian database di file `.env` seperti berikut:

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel_s1ti_api
DB_USERNAME=root
DB_PASSWORD=
```

Lanjutkan dengan:

```bash
php artisan migrate
php artisan storage:link
php artisan serve
```

Backend berjalan di `http://127.0.0.1:8000`. Untuk mengecek, buka `http://127.0.0.1:8000/api/check`.

### 4. Jalankan frontend

Buka terminal baru:

```bash
cd S1TI-client
npm install
cp .env.example .env
npm run dev
```

Frontend berjalan di `http://localhost:5173`.

Isi `.env` frontend:

```
VITE_API_URL=http://127.0.0.1:8000
```

### 5. Buat akun pertama

Aplikasi belum memiliki halaman register, jadi akun dibuat lewat Postman atau Bruno:

```
POST http://127.0.0.1:8000/api/auth/register
Accept: application/json

{
  "name": "Admin S1TI",
  "email": "admin@s1ti.com",
  "password": "password"
}
```

Setelah itu login di `http://localhost:5173` dengan email dan password tersebut.

## Dokumentasi API

Base URL: `http://127.0.0.1:8000/api`

Semua request sebaiknya menyertakan header `Accept: application/json`. Endpoint yang dilindungi membutuhkan header `Authorization: Bearer <token>`.

### Auth

| Method | Endpoint | Auth | Keterangan |
|---|---|---|---|
| POST | `/auth/register` | Tidak | Mendaftarkan user baru dan mengembalikan token |
| POST | `/auth/login` | Tidak | Login, mengembalikan token dan data user |
| GET | `/auth/me` | Ya | Mengambil data user yang sedang login |
| POST | `/auth/logout` | Ya | Menghapus token yang sedang dipakai |

### Books

| Method | Endpoint | Auth | Keterangan |
|---|---|---|---|
| GET | `/books` | Ya | Daftar semua buku |
| POST | `/books` | Ya | Menambah buku (multipart/form-data) |
| GET | `/books/{id}` | Ya | Detail satu buku |
| PUT | `/books/{id}` | Ya | Mengubah buku |
| DELETE | `/books/{id}` | Ya | Menghapus buku beserta gambarnya |

Field untuk tambah dan ubah buku:

| Field | Aturan |
|---|---|
| `title` | wajib, teks, maksimal 255 karakter |
| `author` | wajib, teks, maksimal 255 karakter |
| `image` | opsional, jpg/jpeg/png/webp, maksimal 2 MB |

**Catatan:** PHP tidak membaca body `multipart/form-data` pada request PUT dengan andal. Karena itu, frontend mengubah buku dengan `POST /books/{id}` disertai field `_method=PUT`.

## Alur Autentikasi

1. Pengguna login, lalu server membuat personal access token dan mengirimkannya.
2. Frontend menyimpan token di `localStorage`.
3. Setiap request berikutnya mengirim token lewat header `Authorization: Bearer <token>` (diatur di interceptor Axios).
4. Saat logout, token dihapus dari tabel `personal_access_tokens`, sehingga tidak bisa dipakai lagi.

## Struktur Database

- `users`: id, name, email, password
- `books`: id, user_id (relasi ke users), title, author, image
- `personal_access_tokens`: token milik Sanctum

## Tangkapan Layar

<!-- Tambahkan gambar di sini, contoh: -->
<!-- ![Halaman login](docs/login.png) -->
<!-- ![Halaman buku](docs/books.png) -->

## Pembuat

- Nama: *(isi nama Anda)*
- NIM: *(isi NIM Anda)*
- Mata kuliah: TC719 Pemrograman Berorientasi Platform
