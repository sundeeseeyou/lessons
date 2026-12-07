import Link from "next/link";
import NameCard from "./NameCard";
import TitleCounter from "./TitleCounter";

export default function RoundTwoPage() {
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <Link href="/hooks-drill" className="text-sm underline">
        ← Kembali ke Hooks Drill
      </Link>
      <h1 className="text-2xl font-bold">
        Ronde 2 — Teks Live &amp; Efek Pertama
      </h1>
      <p className="text-sm opacity-75">
        2A: Kartu Nama Live (<code>useState</code>) · 2B: Judul Tab Browser (
        <code>useEffect</code>)
      </p>
      <section className="flex flex-col p-8 bg-gray-200 rounded-md">
        <NameCard />
      </section>
      <section className="flex flex-col p-8 bg-gray-200 rounded-md">
        <TitleCounter />
      </section>
    </main>
  );
}
