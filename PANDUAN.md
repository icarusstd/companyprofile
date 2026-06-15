# PANDUAN LENGKAP — ICARUS STUDIO WEBSITE

Panduan ini mencakup tiga topik utama:
1. Cara mengedit konten website
2. Cara menjalankan website di komputer lokal
3. Cara mendeploy website ke internet

---

## BAGIAN 1 — CARA MENGEDIT KONTEN WEBSITE

### File Utama Konfigurasi

Semua teks, data, dan konten website dikontrol dari SATU FILE:

```
src/config/site.ts
```

Anda tidak perlu menyentuh file komponen lain. Cukup buka `site.ts`, ubah nilainya, simpan — website otomatis terupdate.

---

### 1.1 Mengubah Informasi Studio

```ts
// Di dalam siteConfig:
name: "Icarus Studio",          // Nama studio (muncul di navbar & footer)

tagline: {
  id: "Terbang Lebih Tinggi Bersama Kami",   // Judul hero (bahasa Indonesia)
  en: "Fly Higher With Us",                   // Judul hero (bahasa Inggris)
},

description: {
  id: "Kami adalah agensi...",  // Deskripsi singkat (bahasa Indonesia)
  en: "We are a creative...",   // Deskripsi singkat (bahasa Inggris)
},
```

---

### 1.2 Mengubah Nomor WhatsApp

```ts
whatsapp: "6281234567890",
// Format: kode negara (62 untuk Indonesia) + nomor tanpa 0 di depan
// Contoh: 0812-3456-7890 → ditulis 6281234567890
```

Tombol WhatsApp di pojok kanan bawah akan otomatis terhubung ke nomor ini.

---

### 1.3 Mengubah Email, Telepon, dan Alamat

```ts
email: "hello@icarusstudio.id",
phone: "+62 812 3456 7890",
address: {
  id: "Jakarta, Indonesia",
  en: "Jakarta, Indonesia",
},
```

---

### 1.4 Mengubah Teks Menu Navigasi

```ts
nav: {
  home:      { id: "Beranda",      en: "Home" },
  services:  { id: "Layanan",      en: "Services" },
  portfolio: { id: "Portofolio",   en: "Portfolio" },
  about:     { id: "Tentang Kami", en: "About Us" },
  contact:   { id: "Kontak",       en: "Contact" },
  ctaButton: { id: "Mulai Proyek", en: "Start a Project" },
},
```

---

### 1.5 Mengubah / Menambah Layanan

Setiap layanan memiliki struktur seperti ini:

```ts
{
  id: "branding",           // ID unik (tidak boleh sama)
  icon: "Layers",           // Nama ikon: Layers | Palette | Monitor | TrendingUp
  title: { id: "Branding", en: "Branding" },
  description: {
    id: "Deskripsi dalam bahasa Indonesia.",
    en: "Description in English.",
  },
  items: [
    { id: "Logo Design",      en: "Logo Design" },
    { id: "Brand Identity",   en: "Brand Identity" },
    { id: "Brand Guidelines", en: "Brand Guidelines" },
  ],
  comingSoon: false,
},
```

Untuk layanan "Coming Soon":

```ts
{
  id: "digital-marketing",
  icon: "TrendingUp",
  title: { id: "Digital Marketing", en: "Digital Marketing" },
  description: { id: "...", en: "..." },
  items: [],
  comingSoon: true,
  comingSoonLabel: { id: "Segera Hadir", en: "Coming Soon" },
},
```

> Ikon yang tersedia: `Layers` (branding), `Palette` (desain), `Monitor` (web), `TrendingUp` (marketing)
> Untuk ikon lain, cari di https://lucide.dev dan tambahkan importnya di `Services.tsx`

---

### 1.6 Mengubah / Menambah Portfolio

```ts
portfolio: [
  {
    id: 1,               // Nomor unik
    title: "Nama Proyek",
    category: { id: "Branding", en: "Branding" },
    tag: "branding",     // "branding" atau "design" (untuk filter)
    description: {
      id: "Deskripsi proyek bahasa Indonesia",
      en: "Project description in English",
    },
    color: "#6FC3EE",    // Warna kartu (kode hex)
  },
  // tambahkan lebih banyak di sini...
],
```

---

### 1.7 Mengubah Anggota Tim

```ts
team: [
  {
    id: 1,
    name: "Nama Lengkap",
    role: { id: "Creative Director", en: "Creative Director" },
    initials: "NL",       // Inisial nama (ditampilkan di avatar)
    color: "#6FC3EE",     // Warna avatar
  },
],
```

---

### 1.8 Mengubah Statistik

```ts
stats: [
  { value: "80+", label: { id: "Proyek Selesai", en: "Projects Completed" } },
  { value: "50+", label: { id: "Klien Puas",     en: "Happy Clients" } },
  // tambahkan atau ubah sesuai kebutuhan
],
```

---

### 1.9 Mengubah Link Sosial Media

```ts
social: {
  instagram: "https://instagram.com/username-anda",
  facebook:  "https://facebook.com/username-anda",
  linkedin:  "https://linkedin.com/company/nama-anda",
},
```

---

### 1.10 Mengganti Logo

1. Simpan file logo baru (SVG atau PNG) ke folder `attached_assets/`
2. Buka `src/components/layout/Navbar.tsx` dan `src/components/layout/Footer.tsx`
3. Ubah baris import logo:
   ```tsx
   // Ganti ini:
   import logoPath from "@assets/ikon_icarus2_1781538015961.svg";
   // Menjadi:
   import logoPath from "@assets/nama-logo-baru.svg";
   ```

---

### 1.11 Mengubah Warna Tema

Buka `src/index.css`, cari bagian `:root` (mode terang) dan `.dark` (mode gelap).

Warna utama brand ada di variabel:
```css
--primary: 199 76% 68%;   /* ini adalah #6FC3EE (biru muda Icarus) */
```

Untuk mengubah warna primer, ganti nilai HSL-nya. Gunakan tool online seperti https://hslpicker.com untuk mencari nilai HSL dari kode warna yang Anda inginkan.

---

## BAGIAN 2 — INSTALASI DAN MENJALANKAN DI KOMPUTER LOKAL

### Prasyarat

Pastikan sudah terinstall di komputer Anda:

| Software | Versi Minimum | Download |
|----------|--------------|---------|
| Node.js  | v18 atau lebih baru | https://nodejs.org |
| pnpm     | v8 atau lebih baru | `npm install -g pnpm` |
| Git      | Bebas | https://git-scm.com |

Cek versi yang terpasang:
```bash
node --version    # harus v18+
pnpm --version    # harus v8+
```

---

### Langkah-langkah Instalasi

**Langkah 1 — Download project**

Jika menggunakan Replit, klik tombol tiga titik di pojok kanan atas → "Download as zip". Kemudian ekstrak file zip tersebut.

Atau jika menggunakan Git:
```bash
git clone <url-repository-anda>
cd nama-folder-project
```

**Langkah 2 — Masuk ke folder project**

```bash
# Dari root folder project (yang berisi pnpm-workspace.yaml)
```

**Langkah 3 — Install semua dependencies**

```bash
pnpm install
```

Proses ini akan mendownload semua package yang dibutuhkan. Tunggu hingga selesai (biasanya 1-3 menit tergantung koneksi internet).

**Langkah 4 — Jalankan website**

```bash
pnpm --filter @workspace/icarus-studio run dev
```

**Langkah 5 — Buka di browser**

Setelah perintah di atas berhasil, buka browser dan kunjungi:
```
http://localhost:19525
```

(Port bisa berbeda, lihat output terminal untuk nomor port yang benar)

---

### Perintah Berguna Lainnya

```bash
# Menjalankan website (development)
pnpm --filter @workspace/icarus-studio run dev

# Build untuk production
pnpm --filter @workspace/icarus-studio run build

# Cek error TypeScript
pnpm --filter @workspace/icarus-studio run typecheck
```

---

### Struktur Folder Project

```
artifacts/icarus-studio/
├── src/
│   ├── config/
│   │   └── site.ts            ← FILE UTAMA KONFIGURASI (edit di sini!)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx     ← Navigasi (navbar)
│   │   │   └── Footer.tsx     ← Footer
│   │   ├── sections/
│   │   │   ├── Hero.tsx       ← Bagian hero/halaman utama
│   │   │   ├── Services.tsx   ← Bagian layanan
│   │   │   ├── Portfolio.tsx  ← Bagian portofolio
│   │   │   ├── About.tsx      ← Bagian tentang kami
│   │   │   └── Contact.tsx    ← Bagian kontak
│   │   ├── ui/                ← Komponen UI dasar (jangan diubah)
│   │   └── common/
│   │       └── WhatsAppButton.tsx  ← Tombol WA floating
│   ├── context/
│   │   ├── ThemeContext.tsx   ← Pengaturan dark/light mode
│   │   └── LanguageContext.tsx ← Pengaturan bahasa ID/EN
│   ├── pages/
│   │   └── index.tsx          ← Halaman utama (merakit semua seksi)
│   ├── App.tsx                ← Root aplikasi React
│   ├── main.tsx               ← Entry point
│   └── index.css              ← CSS global & variabel warna tema
├── attached_assets/           ← Simpan aset logo di sini
├── PANDUAN.md                 ← File panduan ini
└── package.json
```

---

## BAGIAN 3 — DEPLOYMENT (UPLOAD KE INTERNET)

### Opsi A — Deploy di Replit (Paling Mudah)

1. Buka project di Replit
2. Klik tombol **"Publish"** atau **"Deploy"** di pojok kanan atas
3. Tunggu proses build selesai
4. Website Anda akan live di domain `nama-project.replit.app`

> Replit menyediakan HTTPS otomatis dan domain gratis.

---

### Opsi B — Deploy di Vercel (Gratis, Profesional)

Vercel cocok untuk website React/Vite dan sangat mudah digunakan.

**Persiapan:**
1. Daftar akun di https://vercel.com (bisa login pakai GitHub)
2. Upload kode project ke GitHub terlebih dahulu

**Cara deploy:**
1. Login ke https://vercel.com/dashboard
2. Klik **"Add New Project"**
3. Import repository dari GitHub
4. Pada bagian **"Root Directory"**, isi: `artifacts/icarus-studio`
5. **Build Command:** `pnpm run build`
6. **Output Directory:** `dist/public`
7. Klik **"Deploy"**

Website Anda akan live dalam 1-2 menit dengan URL seperti `nama-project.vercel.app`.

Untuk domain kustom (contoh: `icarusstudio.id`):
- Beli domain di registrar (Niagahoster, Dewaweb, dll.)
- Di Vercel: Settings → Domains → Add Domain

---

### Opsi C — Deploy di Netlify (Gratis)

1. Daftar di https://netlify.com
2. Build project terlebih dahulu di lokal:
   ```bash
   pnpm --filter @workspace/icarus-studio run build
   ```
3. Folder hasil build ada di: `artifacts/icarus-studio/dist/public/`
4. Di Netlify: drag-and-drop folder `dist/public/` ke dashboard Netlify
5. Website langsung live!

---

### Opsi D — Deploy di Hosting Biasa (cPanel/FTP)

Cocok jika sudah punya hosting (Niagahoster, IDwebhost, dll.)

1. Build project:
   ```bash
   pnpm --filter @workspace/icarus-studio run build
   ```
2. Buka file manager di cPanel hosting Anda
3. Upload isi folder `artifacts/icarus-studio/dist/public/` ke folder `public_html`
4. Website Anda langsung aktif!

---

### Perbandingan Opsi Hosting

| Platform  | Harga | Kemudahan | Domain Gratis | HTTPS |
|-----------|-------|-----------|--------------|-------|
| Replit    | Gratis* | Sangat Mudah | ✓ (.replit.app) | ✓ |
| Vercel    | Gratis* | Mudah | ✓ (.vercel.app) | ✓ |
| Netlify   | Gratis* | Mudah | ✓ (.netlify.app) | ✓ |
| cPanel    | Berbayar | Sedang | Tergantung paket | Tergantung paket |

*Gratis untuk project personal/non-komersial skala kecil

---

## CATATAN PENTING

- Selalu backup file `src/config/site.ts` sebelum melakukan perubahan besar
- Jangan hapus atau rename file di folder `src/components/ui/` — komponen ini digunakan oleh bagian lain
- Jika website tidak tampil setelah perubahan, cek pesan error di terminal
- Untuk bantuan lebih lanjut, hubungi pengembang atau komunitas React Indonesia

---

Dibuat untuk Icarus Studio — Terbang Lebih Tinggi!
