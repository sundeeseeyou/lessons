# Hooks Drill Lab (Selang-Seling: Mudah → Rumit)

Aturan main:

- **Selang-seling sengaja dibuat:** soal sulit selalu diselingi soal gampang/visual supaya nggak jenuh saat _stuck_.
- **Mulai dari data paling receh:** angka, teks, warna — tanpa objek toko dulu.
- **Boleh intip Contekan Pola** di bawah saat lupa sintaks, tutup lagi, lalu ketik sendiri.

Buka di browser: `http://localhost:3000/hooks-drill` (`pnpm dev` di folder `next-lesson`).

---

## Contekan Pola Cepat

| Hook                            | Dipakai untuk                                                           | Bentuk minimal                                                    |
| ------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `useState`                      | Simpan 1 data lokal yang berubah saat diklik/diketik                    | `const [val, setVal] = useState(0)`                               |
| `useRef`                        | Pegang elemen DOM langsung (mis. `.focus()`)                            | `const ref = useRef<HTMLInputElement>(null)`                      |
| `useEffect`                     | Jalankan efek samping _setelah_ render (title tab, timer, localStorage) | `useEffect(() => { ... return () => ... }, [deps])`               |
| `useRouter` / `useSearchParams` | Ubah dan baca query di URL (`?color=red`)                               | `router.replace("?color=red")` / `useSearchParams().get("color")` |
| `useContext`                    | Bagi data antar komponen yang beda cabang (tanpa props)                 | `createContext` → `<Ctx value={...}>` → `useContext(Ctx)`         |
| `useReducer`                    | Kumpulkan banyak aksi ubah state di 1 tempat (`switch`)                 | `const [state, dispatch] = useReducer(reducer, init)`             |
| Custom Hook                     | Bungkus hook yang sering dipakai ulang jadi 1 fungsi `use...`           | `export function useToggle(init = false) { ... }`                 |

---

## Ronde 1 — Fondasi Klik & DOM (`/hooks-drill/round-1`)

- [x] **1A. 🟢 Counter Mini (`useState` angka):**
  - Angka mulai `0`, tombol `+1`, `-1`, dan `Reset`.
- [x] **1B. 🟢 Fokus Otomatis (`useRef`):**
  - Buat `<input>` + tombol `"Fokus ke Input"`.
  - Klik tombol → kursor langsung masuk ke `<input>` (`inputRef.current?.focus()`).

---

## Ronde 2 — Teks Live & Efek Pertama (`/hooks-drill/round-2`)

- [x] **2A. 🟢 Kartu Nama Live (`useState` teks & boolean):**
  - Input teks `name` + tombol toggle `"Mode VIP"` (`true`/`false`).
  - Di bawahnya tampil kartu nama yang langsung berubah teks & warnanya saat diketik/diklik.
- [x] **2B. 🟡 Ubah Judul Tab Browser (`useEffect` dasar):**
  - Buat tombol klik hitung `count` (`useState`).
  - Tambah `useEffect` dengan dependency `[count]` untuk ubah `document.title = \`Klik ${count}x\``.
  - Cek di judul tab browser atas apakah ikut berubah tiap kali diklik.

---

## Ronde 3 — Array & Timer Cleanup (`/hooks-drill/round-3`)

- [x] **3A. 🟢 Daftar Keinginan (`useState` array):**
  - Input teks + tombol `Tambah` → masukkan ke array pakai spread `[...items, text]`.
  - Tambah tombol `Hapus` di tiap baris pakai `.filter()`.
- [x] **3B. 🟡 Stopwatch 1 Detik (`useEffect` + cleanup):**
  - State `seconds` mulai `0` dan state `running` (`false`).
  - Saat `running === true`, jalankan `setInterval(() => setSeconds((s) => s + 1), 1000)` di dalam `useEffect(..., [running])`.
  - **Wajib** `return () => clearInterval(id)` supaya saat di-Pause atau pindah halaman, timernya berhenti dan tidak ngebut.
  - Tambah tombol `Start / Pause` dan `Reset`.

---

## Ronde 4 — URL State & Context Dasar (`/hooks-drill/round-4`)

- [x] **4A. 🟢 Filter Warna via URL (`useRouter` + `useSearchParams`):**
  - Buat 3 tombol: `Merah`, `Biru`, `Reset` yang mengubah URL ke `?color=red`, `?color=blue`, atau bersih (`usePathname()`).
  - Buat komponen kotak di sebelahnya yang membaca `useSearchParams().get("color")` dan ganti warna kotaknya.
  - _Ingat:_ komponen pemakai `useSearchParams()` dibungkus `<Suspense>` di `page.tsx`.
- [x] **4B. 🟡 Papan Nama Global (`useContext` super mini):**
  - Buat `NameContext.tsx` (`"use client"`) berisi `NameContext` + `NameProvider` yang memegang `useState("Guest")`.
  - Komponen `NameInput` (di bawah) punya `<input>` untuk ganti nama.
  - Komponen `NameBadge` (di atas) membaca `useContext(NameContext)` dan tampil `"Halo, {name}"`.
  - Bungkus keduanya dengan `<NameProvider>` di `round-4/page.tsx`.

---

## Ronde Ekstra — Pendalaman `useContext` & `setInterval` (`/hooks-drill/extra`)

Kerjakan sebelum Ronde 5. Semua file ditaruh di folder `hooks-drill/extra/`, buat sendiri `page.tsx`-nya.

### Cara kerja `useContext` (baca dulu)

**Masalahnya:** dua komponen yang berjauhan butuh data yang sama. **`useState` menyimpan, `useContext` mengantar.**

| Kejadian                    | Yang terjadi                                      |
| --------------------------- | ------------------------------------------------- |
| Tombol di komponen A diklik | A memanggil fungsi yang diambil dari context      |
| State di Provider berubah   | Provider membagikan nilai baru                    |
| Komponen B pakai context    | B tampil ulang dengan nilai baru, tanpa lewat props |

**Dipakai di dunia nyata:** tema gelap/terang, data user yang login, keranjang belanja.

### Cara kerja `setInterval` di `useEffect` (baca dulu)

`setInterval` itu seperti menyalakan alarm yang berbunyi berulang. Ia memberi nomor (`id`), dan alarm baru mati kalau nomor itu diberikan ke `clearInterval`.

| Kejadian           | Yang React lakukan                  |
| ------------------ | ----------------------------------- |
| Komponen tampil    | Jalankan efek                       |
| Dependency berubah | Jalankan cleanup lama, baru efek lagi |
| Komponen hilang    | Jalankan cleanup                    |

Timer "mengingat" nilai saat ia dibuat. Karena itu di dalam timer pakai bentuk `(lama) => baru`, supaya selalu dapat nilai terbaru.

**Dipakai di dunia nyata:** "kirim ulang OTP dalam 60 detik", hitung mundur promo, slider otomatis.

### Yang akan kamu pakai

- `createContext`: membuat wadah beserta nilai default.
- `<NamaContext value={...}>`: provider, mengisi wadah.
- `useContext`: membaca isi wadah.
- `useState`: menyimpan data yang bisa berubah.
- `useEffect`: menjalankan sesuatu setelah komponen tampil.
- `setInterval` / `clearInterval`: menyalakan / mematikan timer.

### Contoh jadi

<details>
<summary>Contoh A — useContext: ganti bahasa sapaan</summary>

`LanguageContext.tsx`

```tsx
"use client";

import { createContext, useState, type ReactNode } from "react";

type LanguageValue = {
  lang: string;
  setLang: (lang: string) => void;
};

export const LanguageContext = createContext<LanguageValue>({
  lang: "id",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState("id");

  return (
    <LanguageContext value={{ lang, setLang }}>{children}</LanguageContext>
  );
}
```

`Greeting.tsx` (membaca)

```tsx
"use client";

import { useContext } from "react";
import { LanguageContext } from "./LanguageContext";

export default function Greeting() {
  const { lang } = useContext(LanguageContext);

  return <p>{lang === "id" ? "Selamat pagi" : "Good morning"}</p>;
}
```

`LanguageButtons.tsx` (mengubah)

```tsx
"use client";

import { useContext } from "react";
import { LanguageContext } from "./LanguageContext";

export default function LanguageButtons() {
  const { setLang } = useContext(LanguageContext);

  return (
    <div className="flex gap-4">
      <button type="button" onClick={() => setLang("id")}>
        ID
      </button>
      <button type="button" onClick={() => setLang("en")}>
        EN
      </button>
    </div>
  );
}
```

Di halaman:

```tsx
<LanguageProvider>
  <Greeting />
  <LanguageButtons />
</LanguageProvider>
```

</details>

<details>
<summary>Contoh B — setInterval: kata yang berganti tiap 2 detik</summary>

```tsx
"use client";

import { useEffect, useState } from "react";

const words = ["Ngoding", "Ngopi", "Tidur"];

export default function WordRotator() {
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const id = setInterval(() => {
      // % = sisa bagi, jadi setelah kata terakhir balik ke 0
      setIndex((i) => (i + 1) % words.length);
    }, 2000); // 2000 milidetik = 2 detik

    return () => clearInterval(id);
  }, [running]);

  return (
    <div className="flex gap-4">
      <p>{words[index]}</p>
      <button type="button" onClick={() => setRunning(!running)}>
        {running ? "Stop" : "Start"}
      </button>
    </div>
  );
}
```

</details>

### Soal

- [ ] **E1. 🟢 Warna Pilihan (`useContext`, bertahap):**
  - **a.** Buat context untuk warna (nilai default: abu-abu) dan satu komponen kotak yang membacanya. Selesai kalau: kotak menampilkan tulisan `gray`.
  - **b.** Buat provider yang memberi nilai tetap `red`, lalu bungkus kotaknya. Selesai kalau: tulisannya jadi `red`.
  - **c.** Provider sekarang menyimpan warna di state. Tambah komponen lain berisi tombol Merah, Biru, Hijau. Selesai kalau: klik tombol mengubah tulisan dan warna latar kotak.
- [ ] **E2. 🟢 Lampu Kedip (`setInterval`):**
  - **a.** Kotak yang warnanya tergantung nyala/mati, plus satu tombol sementara untuk membaliknya. Selesai kalau: klik mengganti warna.
  - **b.** Hapus tombolnya, ganti dengan timer yang membalik tiap setengah detik. Selesai kalau: kotak berkedip sendiri dengan irama tetap.
  - **c.** Tambah satu tombol Start/Stop (awalnya berhenti). Selesai kalau: Stop membekukan kedipan, dan Start melanjutkan dengan kecepatan yang sama.
  - **d. Eksperimen:** hapus dulu cleanup-nya, klik Start/Stop beberapa kali, perhatikan apa yang terjadi. Kembalikan cleanup-nya, lalu refresh halaman.
- [ ] **E3. 🟡 Skor Dua Tempat (`useContext` berisi aksi):**
  - **a.** Context membagikan skor beserta dua aksi: tambah poin dan reset. Satu komponen menampilkan skor di atas, komponen lain berisi tombolnya. Selesai kalau: kedua tombol mengubah skor di atas.
  - **b.** Taruh tombol-tombol itu di dalam sebuah komponen kartu. Kartu tidak membaca context dan tidak menerima skor. Selesai kalau: semuanya tetap jalan.
- [ ] **E4. 🟡 Hitung Mundur (`setInterval` yang berhenti sendiri):**
  - **a.** Mulai dari 10, berkurang tiap detik setelah Start, dan Pause menghentikannya.
  - **b.** Di angka 0 berhenti sendiri dan muncul `Selesai!`. Selesai kalau: angka tidak pernah minus.
  - **c.** Reset mengembalikan ke 10 dan diam.
- [ ] **E5. 🔴 Timer Bersama (gabungan keduanya):**
  - Provider menyimpan detik, status jalan/berhenti, dan timernya. Satu komponen hanya menampilkan detik, komponen lain hanya berisi Start/Pause dan Reset.
  - Selesai kalau: semua jalan, dan kedua komponen itu tidak punya `useState` atau `useEffect` sendiri.

<details>
<summary>Hints (buka kalau mentok)</summary>

- **E1:** polanya Contoh A. Warna latar: tulis nama class lengkap dengan ternary seperti 4A. Class yang disambung seperti `` `bg-${color}-500` `` tidak akan terbaca Tailwind.
- **E2:** polanya Contoh B. Datanya `true`/`false`, bukan nomor urut. Setengah detik = `500`.
- **E3:** lihat `toggleTheme` di lesson 11, context bisa membagikan fungsi buatanmu sendiri, bukan hanya `set...`.
- **E4:** `if` di awal efek boleh punya dua syarat. Semua state yang dibaca efek masuk ke daftar dependency.
- **E5:** `useEffect` dari Stopwatch (3B) dipindah ke dalam provider.

</details>

---

## Ronde 5 — Custom Hook & Reducer Pertama (`/hooks-drill/round-5`)

- [ ] **5A. 🟢 Bikin Hook Sendiri (`useToggle`):**
  - Buat file `use-toggle.ts` berisi `export function useToggle(initial = false)` yang mengembalikan `[value, toggle]`.
  - Pakai `useToggle` itu untuk **2 fitur berbeda** sekaligus di halaman:
    1. Tombol `"Show / Hide Rahasia"` (tampilkan/sembunyikan `<p>`),
    2. Tombol `"Mode Gelap Kotak"` (ubah warna kotak).
- [ ] **5B. 🔴 Counter Poin (`useReducer` dasar, 1 komponen):**
  - State: `number` mulai `0`.
  - Buat fungsi `pointsReducer(state: number, action: { type: "plus10" | "minus5" | "reset" }): number`.
  - Pakai `const [points, dispatch] = useReducer(pointsReducer, 0)`.
  - Tambah 3 tombol: `+10`, `-5`, `Reset` yang memanggil `dispatch({ type: "..." })`.

---

## Ronde 6 — Reducer Data & Final Combo (`/hooks-drill/round-6`)

- [ ] **6A. 🟡 Catatan dengan `payload` (`useReducer` array):**
  - State: `string[]` mulai `[]`.
  - Action union: `{ type: "add"; text: string } | { type: "remove"; index: number } | { type: "clear" }`.
  - Input + tombol `Tambah`, tombol `Hapus` per baris, tombol `Clear All`.
- [ ] **6B. 🔴 Bookmark Mini (`useContext` + `useReducer` + Custom Hook):**
  - Buat `BookmarkContext.tsx` yang menggabungkan `createContext`, `useReducer`, `BookmarkProvider`, dan custom hook `useBookmarks()`.
  - State item: `{ id: number; title: string; count: number }[]`.
  - Komponen `BookmarkBadge` di atas menampilkan total semua `count`.
  - Komponen daftar tombol materi (`"State"`, `"Effect"`, `"Context"`) memanggil `dispatch({ type: "add", item })`.
  - Komponen daftar tersimpan punya tombol `+`, `-` (hapus baris jika `0`), dan `Clear`.

Selesai **Ronde 1–6** = seluruh hooks inti React & Next.js sudah kamu kuasai lewat praktik berulang!
