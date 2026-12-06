import Link from "next/link";

export default function RoundThreePage() {
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <Link href="/hooks-drill" className="text-sm underline">
        ← Kembali ke Hooks Drill
      </Link>
      <h1 className="text-2xl font-bold">Ronde 3 — Array &amp; Timer Cleanup</h1>
      <p className="text-sm opacity-75">
        3A: Daftar Keinginan (<code>useState</code> array) · 3B: Stopwatch (
        <code>useEffect</code> + cleanup)
      </p>
    </main>
  );
}
