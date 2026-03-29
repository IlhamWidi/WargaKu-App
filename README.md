<h1 align="center">
  🏘️ WargaKu
</h1>

<p align="center">
  Sistem Administrasi Perumahan Modern — Kelola iuran, tagihan, dan keuangan RT dengan mudah dan transparan.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Laravel-13-FF2D20?style=for-the-badge&logo=laravel&logoColor=white" alt="Laravel" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Inertia.js-v3-9553E9?style=for-the-badge&logo=inertia&logoColor=white" alt="Inertia" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/MySQL-8-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
</p>

---

## 📋 Tentang Proyek

**WargaKu** adalah aplikasi web full-stack untuk manajemen administrasi perumahan. Dibangun dengan arsitektur modern **Laravel + Inertia.js + React** (tanpa API terpisah), sistem ini memungkinkan pengurus RT mengelola seluruh operasional perumahan dari satu dasbor terpusat.

---

## ✨ Fitur Utama

| Modul | Deskripsi |
|-------|-----------|
| 👥 **Manajemen Penghuni** | CRUD data warga + upload foto KTP, penempatan rumah otomatis |
| 🏠 **Manajemen Rumah** | Kelola unit hunian, status (kosong/dihuni), riwayat penghuni |
| 🧾 **Tagihan Iuran** | Generate tagihan bulanan otomatis (satpam & kebersihan) |
| 💳 **Pembayaran** | Catat pembayaran, alokasi ke tagihan, bukti upload |
| 📉 **Pengeluaran** | Catat pengeluaran kas RT dengan kategori & tipe |
| 📊 **Laporan Keuangan** | Grafik pemasukan vs pengeluaran, tren saldo, komposisi biaya |
| 🏡 **Portal Warga** | Warga bisa cek tagihan, riwayat bayar & profil hunian sendiri |
| 🔐 **Multi Role** | Admin (pengurus RT) & Resident (warga) dengan akses berbeda |

---

## 🛠️ Tech Stack

- **Backend**: Laravel 13, PHP 8.3
- **Frontend**: React 19, Inertia.js v3, Tailwind CSS v4
- **Database**: MySQL 8
- **Build Tool**: Vite 8
- **Charts**: Recharts
- **Icons**: Lucide React

---

## 🚀 Instalasi

### Prasyarat
- PHP >= 8.3 & Composer
- Node.js >= 18 & NPM
- MySQL (Laragon / XAMPP)

### Langkah-langkah

```bash
# 1. Clone repositori
git clone https://github.com/IlhamWidi/WargaKu.git
cd WargaKu

# 2. Install dependensi PHP
composer install

# 3. Install dependensi Node.js
npm install

# 4. Konfigurasi environment
cp .env.example .env
# Edit .env: sesuaikan DB_DATABASE, DB_USERNAME, DB_PASSWORD

# 5. Generate application key
php artisan key:generate

# 6. Migrasi & seed database
php artisan migrate --seed

# 7. Buat symlink storage
php artisan storage:link

# 8. Build assets & jalankan server
npm run build
php artisan serve
```

Akses aplikasi di: **http://127.0.0.1:8000**

---

## 🔑 Akun Demo (Setelah Seeder)

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@wargaku.com` | `password` |
| Warga | `budi.santoso@mail.com` | `password` |

---

## 📁 Struktur Proyek

```
app/
├── Http/Controllers/Admin/     # Controller admin (CRUD semua modul)
├── Http/Controllers/Resident/  # Controller portal warga
├── Http/Controllers/Auth/      # Login & ubah password
├── Http/Requests/              # Form request & validasi
├── Models/                     # Eloquent models
└── Services/                   # BillingService, PaymentService, ReportService

resources/js/
├── Pages/Admin/                # Halaman-halaman admin
├── Pages/Resident/             # Halaman portal warga
├── Pages/Auth/                 # Login & ubah password
├── Components/                 # Reusable components (Badge, Modal, dll)
├── Layouts/                    # AdminLayout, ResidentLayout
└── Utils/helpers.js            # Helper functions

database/
├── migrations/                 # 11 migration files
└── seeders/                    # DatabaseSeeder dengan data demo
```

---

## 📄 Lisensi

Proyek ini dibuat untuk keperluan akademik / portofolio.

Laravel is a web application framework with expressive, elegant syntax. We believe development must be an enjoyable and creative experience to be truly fulfilling. Laravel takes the pain out of development by easing common tasks used in many web projects, such as:

- [Simple, fast routing engine](https://laravel.com/docs/routing).
- [Powerful dependency injection container](https://laravel.com/docs/container).
- Multiple back-ends for [session](https://laravel.com/docs/session) and [cache](https://laravel.com/docs/cache) storage.
- Expressive, intuitive [database ORM](https://laravel.com/docs/eloquent).
- Database agnostic [schema migrations](https://laravel.com/docs/migrations).
- [Robust background job processing](https://laravel.com/docs/queues).
- [Real-time event broadcasting](https://laravel.com/docs/broadcasting).

Laravel is accessible, powerful, and provides tools required for large, robust applications.

## Learning Laravel

Laravel has the most extensive and thorough [documentation](https://laravel.com/docs) and video tutorial library of all modern web application frameworks, making it a breeze to get started with the framework.

In addition, [Laracasts](https://laracasts.com) contains thousands of video tutorials on a range of topics including Laravel, modern PHP, unit testing, and JavaScript. Boost your skills by digging into our comprehensive video library.

You can also watch bite-sized lessons with real-world projects on [Laravel Learn](https://laravel.com/learn), where you will be guided through building a Laravel application from scratch while learning PHP fundamentals.

## Agentic Development

Laravel's predictable structure and conventions make it ideal for AI coding agents like Claude Code, Cursor, and GitHub Copilot. Install [Laravel Boost](https://laravel.com/docs/ai) to supercharge your AI workflow:

```bash
composer require laravel/boost --dev

php artisan boost:install
```

Boost provides your agent 15+ tools and skills that help agents build Laravel applications while following best practices.

## Contributing

Thank you for considering contributing to the Laravel framework! The contribution guide can be found in the [Laravel documentation](https://laravel.com/docs/contributions).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
