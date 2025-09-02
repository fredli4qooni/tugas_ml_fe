# Frontend Starter Project

Frontend starter project menggunakan **React 19**, **Tailwind CSS 4**, **Rspack**, dan **Zustand**.

## 🚀 Fitur Utama

- **React 19** sebagai library UI
- **Tailwind CSS 4** untuk styling utility-first
- **Zustand** untuk state management global (user, theme)
- **Rspack** sebagai bundler modern & dev server
- Custom hooks reusable (misal `useFetch`) untuk fetch data dari API
- Komponen UI reusable: Button, Tabs
- Struktur folder terorganisir untuk scalability

## 📁 Struktur Folder

```
src/
├─ assets/          # Icons, images, fonts
├─ common/          # Komponen UI reusable (Button, Tabs)
├─ components/      # Halaman & fitur utama (HomePage)
├─ hooks/           # Custom hooks reusable (useFetch, useAuth)
├─ store/           # Zustand store (user, theme)
├─ utils/           # Utility functions (fetcher, formatter)
├─ types/           # TypeScript type/interface
├─ main.tsx         # Entry point aplikasi
```

## ⚡ Instalasi & Menjalankan Project

### 1. Clone repository
```bash
git clone https://github.com/fredli4qooni/tugas_ml_fe.git
cd tugas_ml_fe
```

### 2. Install dependency menggunakan pnpm
```bash
pnpm install
```

### 3. Jalankan development server
```bash
pnpm dev
```

Buka browser di: `http://localhost:5173`

## 📋 Script yang Tersedia

| Script | Fungsi |
|--------|--------|
| `pnpm dev` | Menjalankan dev server dengan HMR |
| `pnpm build` | Build project untuk production |
| `pnpm lint` | Mengecek error/kesalahan kode menggunakan ESLint |
| `pnpm format` | Merapikan kode otomatis menggunakan Prettier |

## 🗃️ State Management

Zustand digunakan untuk menyimpan state global:
- **User** - login/logout
- **Theme** - light/dark mode

## 🪝 Custom Hooks

- `useFetch` → Mengambil data dari API secara reusable
- Dapat digunakan di berbagai halaman atau komponen

## 🎨 Styling

- Semua styling menggunakan **Tailwind CSS**
- Tema dinamis (light/dark) berdasarkan state global
- Utility-first approach untuk styling yang efisien
