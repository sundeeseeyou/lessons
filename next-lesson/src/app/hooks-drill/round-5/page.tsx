import Link from "next/link";

export default function RoundFivePage() {
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <Link href="/hooks-drill" className="text-sm underline">
        ← Kembali ke Hooks Drill
      </Link>
      <h1 className="text-2xl font-bold">
        Ronde 5 — Custom Hook &amp; Reducer Pertama
      </h1>
      <p className="text-sm opacity-75">
        5A: <code>useToggle</code> custom hook · 5B: Pilih Jumlah Beli (
        <code>useReducer</code> dasar)
      </p>
    </main>
  );
}
