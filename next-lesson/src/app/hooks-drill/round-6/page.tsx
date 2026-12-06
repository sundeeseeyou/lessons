import Link from "next/link";

export default function RoundSixPage() {
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <Link href="/hooks-drill" className="text-sm underline">
        ← Kembali ke Hooks Drill
      </Link>
      <h1 className="text-2xl font-bold">
        Ronde 6 — Reducer Payload &amp; Final Combo
      </h1>
      <p className="text-sm opacity-75">
        6A: Catatan dengan <code>payload</code> · 6B: Bookmark Mini (
        <code>useContext</code> + <code>useReducer</code> + custom hook)
      </p>
    </main>
  );
}
