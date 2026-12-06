import Link from "next/link";
import Counter from "./MiniCounter";
import InputFocus from "../round-2/FocusInput";

export default function RoundOnePage() {
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <Link href="/hooks-drill" className="text-sm underline">
        ← Kembali ke Hooks Drill
      </Link>
      <h1 className="text-2xl font-bold">Ronde 1 — Fondasi Klik &amp; DOM</h1>
      <p className="text-sm opacity-75">
        1A: Counter Mini (<code>useState</code>)
      </p>
      <section className="flex flex-col p-8 bg-gray-200 rounded-md">
        <Counter />
      </section>
      <p className="text-sm opacity-75">
        1B: Fokus Otomatis (<code>useRef</code>)
      </p>
      <section className="flex flex-col p-8 bg-gray-200 rounded-md">
        <InputFocus />
      </section>
    </main>
  );
}
