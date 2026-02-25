<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

<p align="center">
<a href="https://github.com/laravel/framework/actions"><img src="https://github.com/laravel/framework/workflows/tests/badge.svg" alt="Build Status"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/dt/laravel/framework" alt="Total Downloads"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/v/laravel/framework" alt="Latest Stable Version"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/l/laravel/framework" alt="License"></a>
</p>

## Tentang Aplikasi

Aplikasi ini dibangun menggunakan Laravel, sebuah framework PHP dengan sintaks yang ekspresif dan elegan. Laravel dirancang untuk memberikan pengalaman pengembangan yang menyenangkan dan kreatif, serta memudahkan tugas-tugas umum dalam pengembangan web seperti routing, manajemen session, caching, ORM database, migrasi, antrian, dan broadcast event.

## Persyaratan Sistem

Sebelum memulai instalasi, pastikan sistem Anda telah memenuhi persyaratan berikut:

- **PHP** >= 8.1 (dengan ekstensi: OpenSSL, PDO, Mbstring, Tokenizer, XML, Ctype, JSON)
- **Composer** (Manajer dependensi PHP)
- **Node.js** & **NPM** (untuk kompilasi aset front-end)
- **PostgreSQL** >= 12 (database utama)
- **Redis** (untuk cache, session, dan antrian)

## Instalasi

Ikuti langkah-langkah berikut untuk menjalankan aplikasi di lingkungan lokal Anda.

### 1. Clone Repository
```bash
git clone <url-repository>
cd <nama-folder-proyek>
```

### 2. Instal Dependensi PHP
```bash
composer install
```

### 3. Instal Dependensi Node.js
```bash
npm install
```

### 4. Konfigurasi Environment
Salin file .env.example menjadi .env:
```bash
cp .env.example .env
```
Generate key aplikasi:
```bash
php artisan key:generate
```
Buka file .env dan sesuaikan konfigurasi database PostgreSQL serta Redis:
```bash
php artisan key:generateDB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=nama_database_anda
DB_USERNAME=username_anda
DB_PASSWORD=password_anda

REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379
```

### 6. Jalankan Migrasi Database
```bash
php artisan migrate
```

### 7. (Opsional) Jalankan Seeder Data Awal
Aplikasi ini menyediakan command khusus untuk menjalankan seeder individual:
```bash
php artisan seed:run <nama_seeder>
```
Untuk daftar seeder nya ada di **<projek>/app/Commands/SeedRun.php**
<br>Contoh penggunaan:
```bash
php artisan seed:run master_menu
php artisan seed:run hello_admin
```
Jika ingin menjalankan semua seeder sekaligus, Anda dapat membuat seeder utama atau menjalankan satu per satu sesuai kebutuhan.

### 8. Kompilasi Aset Front-End
Untuk pengembangan:
```bash
npm run dev
```
Untuk produksi:
```bash
npm run build
```

### 9. Jalankan Server Lokal
Untuk pengembangan:
```bash
php artisan serve
```
Aplikasi dapat diakses di **http://localhost:8000.**

### 10. Konfigurasi Tambahan (Opsional)
- Laravel Sail: Jika menggunakan Docker, jalankan ./vendor/bin/sail up -d (pastikan Docker terinstall).

- Antrian (Queue): Atur driver antrian di .env (misal redis) dan jalankan php artisan queue:work.

## Mempelajari Laravel

Laravel memiliki [dokumentasi](https://laravel.com/docs) dan tutorial video terlengkap di antara framework PHP modern. Anda dapat memulai dari [Laravel Learn](https://laravel.com/learn) yang akan memandu Anda membangun aplikasi Laravel modern.

Jika lebih suka belajar melalui video, [Laracasts](https://laracasts.com) menyediakan ribuan tutorial tentang Laravel, PHP modern, unit testing, dan JavaScript.

## Sponsor Laravel

Kami mengucapkan terima kasih kepada para sponsor berikut yang mendukung pengembangan Laravel. Jika Anda tertarik menjadi sponsor, kunjungi [Laravel Partners program](https://partners.laravel.com).

### Mitra Premium

- **[Vehikl](https://vehikl.com)**
- **[Tighten Co.](https://tighten.co)**
- **[Kirschbaum Development Group](https://kirschbaumdevelopment.com)**
- **[64 Robots](https://64robots.com)**
- **[Curotec](https://www.curotec.com/services/technologies/laravel)**
- **[DevSquad](https://devsquad.com/hire-laravel-developers)**
- **[Redberry](https://redberry.international/laravel-development)**
- **[Active Logic](https://activelogic.com)**

## Berkontribusi

Terima kasih telah mempertimbangkan untuk berkontribusi pada framework Laravel! Panduan kontribusi dapat ditemukan di [dokumentasi Laravel](https://laravel.com/docs/contributions).

## Kode Etik

Untuk memastikan komunitas Laravel ramah bagi semua orang, harap baca dan patuhi [Kode Etik](https://laravel.com/docs/contributions#code-of-conduct).

## Kerentanan Keamanan

Jika Anda menemukan kerentanan keamanan dalam Laravel, kirimkan email ke Taylor Otwell melalui taylor@laravel.com. Semua kerentanan akan segera ditangani.

## Lisensi

Framework Laravel adalah perangkat lunak open-source yang dilisensikan di bawah [MIT license](https://opensource.org/licenses/MIT).
