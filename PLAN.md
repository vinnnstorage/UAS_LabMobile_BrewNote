# BrewNote — Aplikasi Catatan Resep Kopi (UAS Lab Mobile)

Aplikasi mobile berbasis **React Native + Expo** untuk mencatat, mencari, mengelola, dan menyimpan takaran racikan kopi atau minuman favorit buatan sendiri (**CRUD**).

> **Tidak perlu Docker / Android Studio.** Development & testing cukup pakai **Expo Go** di HP, dan output akhir berupa **link download `.apk`** menggunakan **EAS Build**.

---

## 1. Catatan Analisa Desain Figma (`BrewNote` — Versi Aktif BN 1–42)

Link desain aktif (sudah terhubung ke Figma MCP): [BrewNote - Aplikasi Catatan Resep Kopi (Copy)](https://www.figma.com/design/53NwFhsj1sHebLF1uoDxr6/BrewNote---Aplikasi-Catatan-Resep-Kopi--Copy-?node-id=0-1)

Di bagian bawah Page 1 terdapat **42 frame (`BN 1` – `BN 42`)**, tapi banyak frame yang merupakan **state berbeda dari halaman yang sama** (dibuat untuk klik prototype). Jika dikelompokkan jadi screen React Native, totalnya hanya **~13 screen asli**:

| Screen React Native | Frame Figma (`BN`) yang Termasuk | Keterangan |
| :--- | :--- | :--- |
| **Splash & Welcome** | `BN 1 · Mulai`, `BN 2 · Selamat datang` | Layar pembuka & onboarding |
| **Beranda** | `BN 3 · Beranda` | Home + resep unggulan & populer |
| **Jelajahi** | `BN 4`, `BN 21` (Kopi susu), `BN 22` (Espresso) | 1 screen dengan filter kategori |
| **Detail Resep** | `BN 5`, `BN 16`, `BN 17`, `BN 18`, `BN 19`, `BN 20` | 1 screen dinamis `/recipe/[id]` untuk 6 resep awal |
| **Favorit** | `BN 8`, `BN 30`–`BN 35` | 1 screen favorit (BN 30–35 hanya state setelah tap love) |
| **Koleksi Saya & Hapus** | `BN 23`, `BN 25`, `BN 26`, `BN 27`, `BN 42`, `BN 15` | List resep buatan user (empty/saved/updated) + modal hapus |
| **Tambah & Edit Resep** | `BN 6`, `BN 24` (terisi), `BN 7` | Form CRUD resep (Create & Update) |
| **Riwayat** | `BN 9 · Riwayat` | Daftar riwayat resep |
| **Profil** | `BN 12 · Profil` | Profil user + menu navigasi |
| **Statistik** | `BN 13 · Statistik` | Ringkasan angka & kategori populer |
| **Pengaturan** | `BN 14` (Terang), `BN 28` (Gelap) | 1 screen pengaturan dengan toggle Light/Dark |
| **Catatan Pribadi** | `BN 11`, `BN 36` (Baru), `BN 37` (Tersimpan) | List & tambah catatan pribadi |
| **Timer Seduh** | `BN 10`, `BN 38`–`BN 41` (00:03 → 00:00) | 1 screen countdown timer |

### 6 Resep Default Sesuai Figma (`BN 5`, `BN 16`–`BN 20`)
1. Caramel Macchiato
2. Iced Latte Classic
3. Matcha Coffee Fusion
4. Vanilla Latte
5. Americano
6. Dirty Coffee

### Navigasi & Identitas Visual
- **Bottom Tab Bar (5 menu, sesuai Figma BN 3–12):** `Beranda`, `Favorit`, tombol `+` tengah (`Tambah`), `Riwayat`, `Profil`. *(Route `app/(tabs)/explore.tsx` tetap aktif sebagai hidden tab dan dibuka dari search bar & tombol "Lihat semua" di Beranda.)*
- **Tema Terang & Gelap:** Tersedia di `context/ThemeContext.tsx` (`useTheme()`) dengan palet exact Figma: Warm Cream (`#FCF8F2`), Dark Espresso (`#342119`), Primary Roast (`#834324`), Soft Cream (`#F2E7D9`), Danger (`#A3372D`).
- **Aset Gambar Kopi Lokal:** Sudah diunduh dari Figma di `assets/images/coffee/` dan dipetakan lewat `constants/coffeeImages.ts` (`getRecipeImageSource(imageUri)`).

---

## 2. Tech Stack & Dependency

- **Framework:** React Native + Expo + TypeScript
- **Routing:** `expo-router` (file-based routing, 1 screen = 1 file → minim konflik Git)
- **Penyimpanan Lokal (CRUD):** `@react-native-async-storage/async-storage` (offline-first, langsung jalan di Expo Go & APK)
- **Gambar / Galeri:** `expo-image-picker`
- **Ikon:** `@expo/vector-icons` (Ionicons / MaterialCommunityIcons, bawaan Expo)
- **Build APK:** EAS Build (`preview` profile → menghasilkan link download `.apk`)

---

## 3. Pembagian Tugas 2 Orang

### Orang 1 — Jobdesk Ringan (UI Statis, Navigasi & Read-Only)
Fokus di halaman tampilan, navigasi, dan fitur standalone yang minim logic kompleks:
- [ ] Styling tema warna (`constants/theme.ts`) & **Bottom Tab Bar** (`app/(tabs)/_layout.tsx`)
- [ ] `01_Splash` (`app/splash.tsx`) & `02_Welcome` (`app/welcome.tsx`)
- [ ] `03_Beranda` (`app/(tabs)/index.tsx`) — Banner, chip kategori, list resep populer (baca dari storage)
- [ ] `08_Favorit` (`app/(tabs)/favorites.tsx`) — Grid resep yang ditandai favorit
- [ ] `12_Profil` (`app/(tabs)/profile.tsx`) & `14_Pengaturan` (`app/settings.tsx`)
- [ ] *(Opsional)* `10_Timer` (`app/timer.tsx`) — Countdown timer seduh kopi

**Branch Git:** `feat/ui-pages`

### Orang 2 — Jobdesk Inti / Lebih Berat (Data, CRUD Penuh & Build APK)
Fokus di logic penyimpanan, pencarian/filter, form dinamis, dan rilis APK:
- [ ] Finalisasi Data Layer & CRUD (`types/recipe.ts`, `services/recipeStorage.ts`)
- [ ] `04_Jelajahi` (`app/(tabs)/explore.tsx`) — Search bar, filter kategori, grid semua resep
- [ ] `05_Detail_Resep` (`app/recipe/[id].tsx`) — Detail resep lengkap, toggle favorit, navigasi edit/hapus
- [ ] `06_Tambah_Resep` (`app/(tabs)/add.tsx`) — Form tambah resep + pilih foto + validasi
- [ ] `07_Edit_Resep` (`app/recipe/edit/[id].tsx`) — Form edit resep (pre-filled)
- [ ] `15_Konfirmasi_Hapus` — Modal konfirmasi hapus resep
- [ ] *(Opsional)* `09_Riwayat` (`app/history.tsx`), `11_Catatan` (`app/notes.tsx`), `13_Statistik` (`app/stats.tsx`)
- [ ] **EAS Build** (`eas.json`) sampai keluar **link download `.apk`**

**Branch Git:** `feat/crud-core`

---

## 4. Prioritas Pengerjaan (MVP dulu, Bonus belakangan)

1. **Prioritas 1 (Wajib UAS — CRUD Lengkap):**
   `Beranda` → `Jelajahi` (Search & Filter) → `Detail Resep` → `Tambah Resep` → `Edit Resep` → `Konfirmasi Hapus` → `Favorit`.
2. **Prioritas 2 (Pelengkap UI):**
   `Splash`, `Welcome`, `Profil`, `Pengaturan`.
3. **Prioritas 3 (Bonus jika waktu cukup):**
   `Timer`, `Catatan`, `Riwayat`, `Statistik`.

---

## 5. Checklist Collab & Aturan Git

Agar tidak bentrok saat kerja berdua:
1. **Jangan langsung push ke `main`** saat bikin fitur; gunakan branch masing-masing (`feat/ui-pages` dan `feat/crud-core`), lalu merge lewat Pull Request / `git merge`.
2. **Selalu `git pull origin main`** sebelum mulai kerja setiap hari.
3. **Kerja di file screen masing-masing** sesuai mapping di atas.
4. **Jangan install package diam-diam:** kalau menambah library (`npx expo install ...`), kabari partner dan push agar partner menjalankan `npm install`.
5. **Samakan versi Expo Go** di HP masing-masing (install versi terbaru dari Play Store / App Store).
6. **Test Build APK lebih awal** (minimal 1–2 hari sebelum deadline) karena antrean cloud build gratis EAS kadang memakan waktu 10–30 menit.

---

## 6. Cara Menjalankan Project (Development)

```bash
# 1. Install dependency (cukup sekali setelah clone / saat package.json berubah)
npm install

# 2. Jalankan Expo dev server
npx expo start
```
Scan QR code yang muncul di terminal menggunakan aplikasi **Expo Go** di HP (pastikan laptop & HP di Wi-Fi yang sama, atau jalankan `npx expo start --tunnel` jika beda jaringan).

---

## 7. Cara Build Link APK (EAS Build)

```bash
# 1. Login ke akun Expo (buat akun gratis di https://expo.dev)
npx eas-cli login

# 2. Build APK Android (profil preview sudah disiapkan di eas.json)
npx eas-cli build -p android --profile preview
```
Setelah proses build di cloud selesai, Expo akan memberikan **link download `.apk`** dan QR code yang bisa langsung diinstall di HP Android atau dikumpulkan untuk UAS.
