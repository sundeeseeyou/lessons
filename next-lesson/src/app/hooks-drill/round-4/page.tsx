import Link from "next/link";
import { Suspense } from "react";
import ActiveBox from "./ActiveBox";
import Filter from "./Filter";
import { NameProvider } from "./NameContext";
import NameBadge from "./NameBadge";
import NameInput from "./NameInput";

export default function RoundFourPage() {
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <Link href="/hooks-drill" className="text-sm underline">
        ← Kembali ke Hooks Drill
      </Link>
      <h1 className="text-2xl font-bold">
        Ronde 4 — URL State &amp; Context Dasar
      </h1>
      <p className="text-sm opacity-75">
        4A: Filter Warna URL (<code>useRouter</code> +{" "}
        <code>useSearchParams</code>) · 4B: Papan Nama Global (
        <code>useContext</code>)
      </p>
      <section className="flex flex-col p-8 bg-gray-200 rounded-md gap-4">
        <Filter />
        <Suspense>
          <ActiveBox />
        </Suspense>
      </section>
      <section className="flex flex-col p-8 bg-gray-200 rounded-md gap-4">
        <NameProvider>
          <NameBadge />
          <NameInput />
        </NameProvider>
      </section>
    </main>
  );
}
