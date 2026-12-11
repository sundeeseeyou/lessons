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

### Dipakai di mana

| Soal                     | Dipakai di dunia nyata                                                   |
| ------------------------ | ------------------------------------------------------------------------ |
| E1 Warna Pilihan         | Pilihan tema aplikasi (warna aksen) yang dibaca banyak komponen          |
| E2 Banner Promo Otomatis | Slider promo di toko online, berhenti saat kursor ada di atasnya         |
| E3 Keranjang Mini        | Angka keranjang di header, tombol "Tambah" di tiap kartu produk          |
| E4 Kirim Ulang OTP       | Tombol "Kirim ulang kode" di halaman login dan registrasi                |
| E5 Sesi Habis Otomatis   | Peringatan "sesi berakhir" di internet banking dan dashboard admin       |

### Beda contoh dengan soal

| Contoh               | Soal | Yang berbeda                                                                                                |
| -------------------- | ---- | ----------------------------------------------------------------------------------------------------------- |
| A (bahasa sapaan)    | E1   | Nilainya warna, bukan `id`/`en`. Yang membaca berupa kotak berlatar warna. Pilihannya 3, bukan 2.          |
| A (bahasa sapaan)    | E3   | Yang dibagikan angka dan fungsi buatanmu sendiri (tambah, kosongkan). Tombolnya ada di dalam komponen lain. |
| B (kata berganti)    | E2   | Datanya teks promo. Ada tombol Berikutnya manual. Timer berhenti karena kursor, bukan tombol Stop.         |
| B (kata berganti)    | E4   | Menghitung turun, bukan berputar. Berhenti sendiri di 0, bukan lewat tombol.                                |
| A dan B digabung     | E5   | Timer hidup di dalam Provider. Komponen yang memakainya tidak punya state sendiri.                          |

### Soal

- [x] **E1. 🟢 Warna Pilihan (`useContext` + state):**
  - **a. Baca default.** Buat context untuk warna dengan nilai default `gray`, dan satu komponen kotak yang membacanya lalu menampilkan warnanya sebagai tulisan. Taruh kotak itu di halaman **tanpa Provider**. Selesai kalau: kotak menampilkan tulisan `gray`.
  - **b. Provider + state + tombol.** Buat Provider yang menyimpan warna di `useState` (awalnya `gray`) dan membagikan warna beserta fungsi pengubahnya. Buat komponen lain berisi tombol Merah, Biru, Hijau yang memanggil fungsi pengubah itu. Bungkus kotak dan tombolnya dengan Provider di halaman. Selesai kalau: klik tombol mengubah tulisan **dan** warna latar kotak.
- [ ] **E2. 🟢 Banner Promo Otomatis (`setInterval` + jeda):**
  - **a. Banner manual.** Simpan 3 teks promo di sebuah array. Tampilkan satu banner dan tombol `Berikutnya`. Setelah banner terakhir, kembali ke yang pertama. Selesai kalau: klik terus-menerus berputar tanpa error.
  - **b. Otomatis.** Pertahankan tombolnya, tambah timer yang berganti banner tiap 3 detik. Selesai kalau: banner berganti sendiri, dan tombol `Berikutnya` masih jalan.
  - **c. Jeda saat kursor di atas banner.** Selesai kalau: kursor masuk membuat banner diam, kursor keluar melanjutkannya.
  - **d. Eksperimen:** hapus dulu cleanup-nya, masuk-keluarkan kursor beberapa kali, perhatikan kecepatan banner. Kembalikan cleanup-nya, lalu refresh halaman.
- [ ] **E3. 🟡 Keranjang Mini (`useContext` berisi aksi):**
  - **a.** Context membagikan jumlah item beserta dua aksi buatanmu: tambah satu item dan kosongkan keranjang. Satu komponen header menampilkan `Keranjang: N`, komponen lain berisi tombol `Tambah` dan `Kosongkan`. Selesai kalau: kedua tombol mengubah angka di header.
  - **b.** Pasang komponen tombol itu di dalam komponen kartu produk (nama dan harga bebas). Kartu sendiri tidak membaca context dan tidak menerima jumlah lewat props. Selesai kalau: semuanya tetap jalan, dan dua kartu produk di halaman sama-sama menambah ke keranjang yang sama.
- [ ] **E4. 🟡 Kirim Ulang OTP (`setInterval` yang berhenti sendiri):**
  - **a.** Tombol `Kirim OTP`. Setelah diklik, tombol nonaktif dan bertuliskan `Kirim ulang dalam 10 detik`. Selesai kalau: klik menonaktifkan tombol dan menampilkan angka 10. (Untuk latihan 10 detik, di aplikasi nyata biasanya 60.)
  - **b.** Angkanya turun tiap detik. Selesai kalau: 10, 9, 8, dan seterusnya.
  - **c.** Di angka 0 hitungan berhenti sendiri dan tombol aktif lagi dengan tulisan `Kirim ulang`. Selesai kalau: angka tidak pernah minus.
  - **d.** Klik `Kirim ulang` mengulang hitungan dari 10. Selesai kalau: bisa diulang berkali-kali tanpa angka melompat.
- [ ] **E5. 🔴 Sesi Habis Otomatis (gabungan keduanya):**
  - Sesi berlangsung 30 detik untuk latihan (aslinya misalnya 15 menit).
  - **a.** Provider menyimpan sisa detik (mulai 30) dan menjalankan timernya sejak halaman terbuka. Satu komponen badge menampilkan `Sesi berakhir dalam N detik`. Selesai kalau: angka turun sendiri.
  - **b.** Komponen lain berisi tombol `Perpanjang sesi` yang mengembalikan sisa detik ke 30. Selesai kalau: klik mengembalikan ke 30 dan hitungan lanjut.
  - **c.** Di 0 hitungan berhenti, badge menampilkan `Sesi habis, silakan login ulang`, dan tombol `Perpanjang sesi` jadi nonaktif. Selesai kalau: angka tidak pernah minus.
  - Selesai kalau semuanya jalan, dan badge serta tombolnya tidak punya `useState` atau `useEffect` sendiri.

<details>
<summary>Hints (buka kalau mentok)</summary>

- **E1:** polanya Contoh A. Warna latar: tulis nama class lengkap dengan ternary seperti 4A. Class yang disambung seperti `` `bg-${color}-500` `` tidak akan terbaca Tailwind.
- **E2:** polanya Contoh B, dengan `% panjang array` agar balik ke awal. Untuk jeda, simpan satu state `true`/`false` yang diubah oleh `onMouseEnter` dan `onMouseLeave` di elemen banner. Efek yang membaca state itu wajib memasukkannya ke daftar dependency. 3 detik = `3000`.
- **E3:** lihat `toggleTheme` di lesson 11, context bisa membagikan fungsi buatanmu sendiri (mis. `addItem`), bukan hanya `set...`. Komponen tombol cukup mengambil fungsi yang ia butuhkan.
- **E4:** tidak perlu state terpisah untuk "sedang jalan", karena `sisa > 0` sudah berarti itu. Simpan perbandingannya di satu variabel, pakai variabel itu sebagai syarat di awal efek dan sebagai dependency. Di dalam timer pakai bentuk `(lama) => baru`.
- **E5:** efek dari E4 dipindah ke dalam Provider. Provider membagikan sisa detik dan fungsi `extend` buatanmu, komponen lain hanya membaca dan memanggil.

</details>

---

## Ronde 5 — Custom Hook & Reducer Pertama (`/hooks-drill/round-5`)

### Cara kerja `useReducer` (untuk 5B, baca dulu)

**Masalahnya:** satu data bisa berubah dengan beberapa cara, dan tiap cara punya aturan sendiri (batas minimal, batas maksimal). Kalau aturan itu tersebar di tiap tombol, gampang saling bertentangan. **`useState` menyimpan, `useReducer` menaruh semua aturan perubahan di satu fungsi.**

| Kejadian                  | Yang terjadi                                                                       |
| ------------------------- | ---------------------------------------------------------------------------------- |
| Tombol diklik             | Tombol memanggil `dispatch({ type: "..." })`. Ia hanya menyebut _apa yang terjadi_ |
| React memanggil reducer   | `reducer(stateSekarang, action)`, dengan `action` yang tadi dikirim                |
| Reducer mengembalikan nilai | Nilai itu jadi state baru, lalu komponen tampil ulang                            |

Aturan reducer: fungsi biasa di luar komponen, tidak mengubah state lama, dan **selalu `return` nilai baru** untuk setiap `type`.

**Dipakai di dunia nyata:** pemilih jumlah beli, keranjang belanja, formulir bertahap, pemutar musik (play, pause, next).

### Yang akan kamu pakai

- `useReducer(reducer, nilaiAwal)`: mengembalikan `[state, dispatch]`.
- `reducer(state, action)`: fungsi yang memutuskan state baru.
- `dispatch({ type })`: mengirim "apa yang terjadi" ke reducer.
- `switch (action.type)`: memilih aturan sesuai `type`.

### Contoh jadi

<details>
<summary>Contoh — useReducer: volume pemutar musik</summary>

```tsx
"use client";

import { useReducer } from "react";

type VolumeAction = { type: "up" | "down" | "mute" };

function volumeReducer(state: number, action: VolumeAction): number {
  switch (action.type) {
    case "up":
      // Math.min: hasilnya tidak pernah lewat 10
      return Math.min(state + 1, 10);
    case "down":
      // Math.max: hasilnya tidak pernah di bawah 0
      return Math.max(state - 1, 0);
    case "mute":
      return 0;
  }
}

export default function VolumeControl() {
  const [volume, dispatch] = useReducer(volumeReducer, 5);

  return (
    <div className="flex gap-4">
      <button type="button" onClick={() => dispatch({ type: "down" })}>
        -
      </button>
      <p>Volume: {volume}</p>
      <button type="button" onClick={() => dispatch({ type: "up" })}>
        +
      </button>
      <button type="button" onClick={() => dispatch({ type: "mute" })}>
        Mute
      </button>
    </div>
  );
}
```

</details>

### Beda contoh dengan 5B

| Contoh (volume)                 | 5B (jumlah beli)                      |
| ------------------------------- | ------------------------------------- |
| `volumeReducer`                 | `quantityReducer`                     |
| `"up"` / `"down"` / `"mute"`    | `"increase"` / `"decrease"` / `"reset"` |
| Awal `5`, batas `0` sampai `10` | Awal `1`, batas `1` sampai `5`        |
| `mute` mengembalikan `0`        | `reset` mengembalikan `1`             |
| Tombol `-`, `+`, `Mute`         | Tombol `+`, `-`, `Reset`              |

### Soal

- [ ] **5A. 🟢 Bikin Hook Sendiri (`useToggle`):**
  - Buat file `use-toggle.ts` berisi `export function useToggle(initial = false)` yang mengembalikan `[value, toggle]`.
  - Pakai `useToggle` itu untuk **2 fitur berbeda** sekaligus di halaman:
    1. Tombol `"Show / Hide Rahasia"` (tampilkan/sembunyikan `<p>`),
    2. Tombol `"Mode Gelap Kotak"` (ubah warna kotak).
- [ ] **5B. 🔴 Pilih Jumlah Beli (`useReducer` dasar, 1 komponen):**
  - Dipakai di dunia nyata: pemilih jumlah (`- 1 +`) di halaman produk toko online, dengan batas stok.
  - State: `number` mulai `1`.
  - Buat fungsi `quantityReducer(state: number, action: { type: "increase" | "decrease" | "reset" }): number`. Semua aturan ditaruh di dalam reducer: `increase` tidak melewati `5` (stok), `decrease` tidak turun di bawah `1`, `reset` kembali ke `1`.
  - Pakai `const [quantity, dispatch] = useReducer(quantityReducer, 1)`.
  - Tambah 3 tombol: `+`, `-`, `Reset` yang hanya memanggil `dispatch({ type: "..." })`.
  - Selesai kalau: angka tidak pernah di bawah 1 atau di atas 5, dan tidak ada `if` pembatas di tombolnya (aturan batas hanya ada di reducer).

<details>
<summary>Hints (buka kalau mentok)</summary>

- **5B:** mulai dari kerangka `switch` dengan 3 `case` yang cuma mengembalikan angka biasa (tanpa batas) sampai tombolnya jalan. Baru tambahkan batas 5 dan 1 satu per satu.
- **5B:** reducer hanya `return` nilai baru. Ia tidak memanggil `setState` atau `dispatch`.

</details>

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
