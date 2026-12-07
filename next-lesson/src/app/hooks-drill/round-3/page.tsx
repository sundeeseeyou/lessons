import Link from "next/link";

import Wishlist from "./Wishlist";
import Stopwatch from "./Stopwatch";
export default function RoundThreePage() {
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <Link href="/hooks-drill" className="text-sm underline">
        ← Kembali ke Hooks Drill
      </Link>
      <h1 className="text-2xl font-bold">
        Ronde 3 — Array &amp; Timer Cleanup
      </h1>
      <p className="text-sm opacity-75">
        3A: Daftar Keinginan (<code>useState</code> array) · 3B: Stopwatch (
        <code>useEffect</code> + cleanup)
      </p>
      <h3 className="text-3xl font-bold">Simple Wishlist</h3>
      <section className="flex flex-col p-8 bg-gray-200 rounded-md">
        <Wishlist />
      </section>
      <h3 className="text-3xl font-bold">Simple Stopwatch</h3>
      <section className="flex flex-col p-8 bg-gray-200 rounded-md">
        <Stopwatch />
      </section>
    </main>
  );
}
