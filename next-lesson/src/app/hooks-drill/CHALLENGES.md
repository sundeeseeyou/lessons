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
- [ ] **4B. 🟡 Papan Nama Global (`useContext` super mini):**
  - Buat `NameContext.tsx` (`"use client"`) berisi `NameContext` + `NameProvider` yang memegang `useState("Guest")`.
  - Komponen `NameInput` (di bawah) punya `<input>` untuk ganti nama.
  - Komponen `NameBadge` (di atas) membaca `useContext(NameContext)` dan tampil `"Halo, {name}"`.
  - Bungkus keduanya dengan `<NameProvider>` di `round-4/page.tsx`.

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
