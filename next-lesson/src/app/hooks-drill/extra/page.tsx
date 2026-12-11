import Link from "next/link";
import ColorReader from "./ColorReader";
import { ColorProvider } from "./ColorContext";
import ColorButton from "./ColorButton";
import PromoBanner from "./PromoBanner";

export default function ExtraPage() {
  return (
    <main className="mx-auto max-w-2xl space-y-8 p-8">
      <section className="flex flex-col gap-8 mb-16">
        <Link href="/hooks-drill" className="text-sm underline">
          ← Kembali ke Hooks Drill
        </Link>
        <h1 className="text-2xl font-bold mt-8">
          Ronde Extra — useContext &amp; setInterval
        </h1>
        <p className="text-sm opacity-75">
          3A: Daftar Keinginan (<code>useState</code> array) · 3B: Stopwatch (
          <code>useEffect</code> + cleanup)
        </p>
        <h3 className="text-3xl font-bold">Simple Color</h3>
        <ColorProvider>
          <ColorReader />
          <ColorButton />
        </ColorProvider>
      </section>
      <h3 className="text-3xl font-bold">Banner Promo</h3>
      <PromoBanner />
    </main>
  );
}
