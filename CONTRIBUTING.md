# Panduan Tim & Alur Kerja GitHub - Berkesan Coffee

Dokumen ini menjadi acuan kerja tim frontend **Berkesan Coffee** untuk proses perombakan (revamp) dari Vanilla HTML/CSS/JS menuju **React + Tailwind CSS**, agar kode antar anggota tidak tabrakan (*merge conflict*) dan perubahan tidak langsung live di production Vercel.

---

## 1. Struktur Tim & Pembagian Halaman

Pembagian tanggung jawab mengikuti pembagian desain di Figma:

| Anggota | Role | Halaman / Modul | Rekomendasi Branch |
|---|---|---|---|
| **Fahmi** | Lead, Reviewer, Admin & Kasir | Admin Page, Kasir Page, Setup Project React/Tailwind, Config Global & Merge PR | `feat/admin-page`, `feat/kasir-page`, `chore/setup-react` |
| **abin** | Frontend Dev | Home (Landing Page) | `feat/home-page` |
| **Boyaa** | Frontend Dev | About Us | `feat/about-page` |
| **nathan** | Frontend Dev | Menu & Order (Self-Ordering Pelanggan) | `feat/menu-order` |
| **fiqar** | Frontend Dev | Login (Auth JWT & Redirect Role) | `feat/login-page` |

---

## 2. Rekomendasi Struktur Folder React + Tailwind

Agar setiap orang bekerja di file/folder yang terpisah dan minim konflik, gunakan struktur berbasis halaman:

```text
src/
├── api/                  # [Shared] Client API & konfigurasi URL Railway (Lead)
├── components/
│   ├── ui/               # [Shared] Komponen umum (Button, Modal, Input, Card)
│   └── layout/           # [Shared] Navbar, Footer, Sidebar
├── pages/
│   ├── Home/             # Dipegang: abin
│   ├── About/            # Dipegang: Boyaa
│   ├── Menu/             # Dipegang: nathan (halaman order pelanggan)
│   ├── Login/            # Dipegang: fiqar
│   ├── Admin/            # Dipegang: Fahmi
│   └── Kasir/            # Dipegang: Fahmi
├── routes/               # [Shared] Konfigurasi React Router (Lead)
├── utils/                # [Shared] Helper (format rupiah, tanggal, dll.)
├── App.jsx               # [Shared] Root app (Lead)
└── main.jsx              # [Shared] Entry point (Lead)
```

### Aturan File Bersama (*Shared Files*)
File berikut **rawan konflik**:
- `package.json`, `package-lock.json`
- `vercel.json`
- `src/App.jsx`, `src/main.jsx`, `src/routes/*`
- `src/api/*`, `src/components/ui/*`, `src/components/layout/*`
- Konfigurasi Tailwind & CSS global

**Aturan main:**
1. Jangan mengedit file bersama di dalam branch fitur halaman.
2. Jika butuh package baru, komponen global baru, atau perubahan route, koordinasikan dengan **Fahmi (Lead)** atau buat Pull Request (PR) terpisah yang kecil dan cepat di-merge ke `dev`.

---

## 3. Strategi Branching (Agar Tidak Langsung Live di Vercel)

Gunakan alur **3 lapis branch**:

```text
main        → Production (live di berkesan-coffe.vercel.app)
 └── dev    → Staging / Integrasi (tempat gabung semua kerjaan tim)
      ├── feat/home-page      (abin)
      ├── feat/about-page     (Boyaa)
      ├── feat/menu-order     (nathan)
      ├── feat/login-page     (fiqar)
      ├── feat/admin-page     (Fahmi)
      └── feat/kasir-page     (Fahmi)
```

- **`main`**: Hanya untuk versi final yang sudah stabil dan siap dipakai user. **Dilarang push langsung ke `main`.**
- **`dev`**: Branch integrasi. Semua branch fitur dibuat dari `dev` dan di-PR kembali ke `dev`.
- **`feat/*` / `fix/*` / `chore/*`**: Branch kerja masing-masing anggota.

### Efek di Vercel
- Push/merge ke **`main`** → memperbarui website utama (`berkesan-coffe.vercel.app`).
- Push/PR ke **`dev`** atau **`feat/*`** → Vercel otomatis membuat **Preview URL sementara** yang terpisah, sehingga aman untuk dicek dan dites tim tanpa mengganggu website utama.

---

## 4. Setting Rekomendasi di GitHub

Dilakukan oleh **Fahmi (Lead)** di `Settings → Branches → Add branch protection rule` untuk **`main`** dan **`dev`**:
1. Centang **Require a pull request before merging**.
2. Centang **Require approvals** (minimal `1` reviewer).
3. Nonaktifkan **Allow force pushes** dan **Allow deletions**.

*(Untuk `vercel.json` saat migrasi ke React SPA nanti: pastikan ada rewrite fallback ke `/index.html` agar reload di halaman seperti `/admin`, `/login`, `/order` tidak 404 di Vercel.)*

---

## 5. Panduan Persiapan & Penginstalan (Wajib Seragam Semua Anggota)

Ikuti langkah ini agar versi tools, dependency, dan konfigurasi di laptop semua anggota tim sama persis.

### A. Tools yang Harus Diinstall
1. **Node.js (LTS)** — disarankan versi **20 LTS** (minimal v18). Cek dengan:
   ```bash
   node -v
   npm -v
   ```
2. **Git** — cek dengan:
   ```bash
   git --version
   ```
   Set identitas Git (sekali saja):
   ```bash
   git config --global user.name "Nama Kamu"
   git config --global user.email "email-github@kamu.com"
   ```
3. **VS Code** + ekstensi yang disarankan:
   - **Tailwind CSS IntelliSense**
   - **ESLint**
   - **Prettier - Code formatter**
   - **ES7+ React/Redux/React-Native snippets** (opsional)

### B. Clone Repo & Masuk ke Branch `dev`
```bash
git clone git@github.com:fhdytt/berkesan-coffe.git
cd berkesan-coffe
git checkout dev
git pull origin dev
```
*(Jika belum setup SSH key di GitHub, gunakan URL HTTPS: `https://github.com/fhdytt/berkesan-coffe.git`.)*

### C. Install Dependency (Setelah Setup React Masuk ke `dev`)
> **Penting:** Jangan menjalankan `create-vite` / `npm create` / install React & Tailwind sendiri-sendiri di branch masing-masing. Tunggu **Fahmi (Lead)** selesai push fondasi React + Tailwind ke branch `dev`, supaya versi package dan struktur folder semua anggota seragam.

Gunakan **npm** saja (jangan campur dengan `yarn` atau `pnpm` agar `package-lock.json` tidak bentrok):
```bash
npm install
```

### D. Setup Environment Variable Lokal
Setelah fondasi React tersedia di `dev`, buat file `.env.local` di root folder `berkesan-coffe` (jangan di-commit ke GitHub):
```env
VITE_API_URL=https://sublime-laughter-production.up.railway.app
```
*(Sesuaikan nama prefix variable jika nanti bundler yang dipakai berbeda, misalnya `NEXT_PUBLIC_API_URL`.)*

### E. Menjalankan Project di Lokal
```bash
npm run dev
```
Buka URL lokal yang muncul di terminal untuk mengetes tampilan sebelum membuat Pull Request.

### F. Aturan Keseragaman Dependency
- Jangan menghapus atau mengubah `package-lock.json` secara manual.
- Jika butuh library tambahan (contoh: icon, chart, router, QR), koordinasikan dulu dengan **Fahmi (Lead)** agar diinstall sekali saja di `dev`, lalu semua anggota cukup menjalankan `git pull origin dev` dan `npm install`.

---

## 6. Alur Kerja Harian Tim

Sebelum mulai coding atau membuat branch baru:

```bash
# 1. Pindah ke branch dev dan ambil update terbaru
git checkout dev
git pull origin dev

# 2. Buat branch kerja sesuai tugas masing-masing
git checkout -b feat/nama-fitur
```

Saat selesai mengerjakan bagian kecil / milestone:

```bash
# 3. Cek file yang berubah (pastikan tidak sengaja mengubah file orang lain)
git status

# 4. Stage dan commit dengan pesan yang jelas
git add .
git commit -m "feat(home): buat section hero sesuai figma"

# 5. Push ke GitHub (aman, tidak mengubah web production)
git push -u origin feat/nama-fitur
```

Langkah selanjutnya di GitHub:
1. Buka **Pull Request** dengan **base: `dev`** (bukan `main`).
2. Isi template PR dan sertakan screenshot atau link Preview URL Vercel.
3. Minta review dari **Fahmi (Lead)**.
4. Setelah disetujui dan dites → **Merge** ke `dev`.
5. Setelah semua halaman di `dev` selesai & terintegrasi penuh → baru buka **PR dari `dev` ke `main`** untuk rilis production.

### Format Pesan Commit
Gunakan prefix sederhana agar riwayat Git rapi:
- `feat(halaman): ...` — fitur atau tampilan baru (contoh: `feat(menu): tambah filter kategori`)
- `fix(halaman): ...` — perbaikan bug (contoh: `fix(login): validasi form kosong`)
- `style(halaman): ...` — penyesuaian styling / Tailwind
- `chore: ...` — konfigurasi project, install package, dll.

---

## 7. Sinkronisasi dengan Branch `dev` Terbaru

Jika ada PR anggota lain yang sudah masuk ke `dev`, tarik pembaruan agar branch lokal tidak terlalu tertinggal:

```bash
git checkout dev
git pull origin dev
git checkout feat/nama-fitur
git merge dev
```

Selesaikan konflik (jika ada) di lokal sebelum push ulang.

---

## 8. Catatan Integrasi Backend (Railway)

- Base URL backend: `https://sublime-laughter-production.up.railway.app` (di versi React, disarankan disimpan di environment variable `VITE_API_URL` atau `NEXT_PUBLIC_API_URL`).
- Backend sudah mengizinkan origin `*.vercel.app` di konfigurasi CORS, sehingga Preview URL Vercel tetap dapat mengakses API.
- **Perhatian:** Backend Railway saat ini terhubung ke **database production**. Saat mengetes dari lokal atau Preview URL, berhati-hatilah saat melakukan aksi yang mengubah data (membuat order, mengubah status, atau menghapus menu/user).
- **Catatan Bug / Kontrak API Lama** yang perlu disesuaikan saat rebuild di React:
  - Metode bayar transfer di backend menggunakan nilai `'transfer'` (atau `'va'`), bukan `'bank_transfer'`.
  - Role yang diizinkan middleware backend saat ini hanya `'admin'` dan `'kasir'`.
  - Pastikan proses logout menghapus `token` dan `user` dari `localStorage`.
  - Pada halaman kelola menu Admin, gunakan endpoint yang juga menampilkan menu nonaktif (`GET /api/menu/admin/all`) agar admin dapat mengaktifkan kembali menu yang pernah di-soft-delete.
