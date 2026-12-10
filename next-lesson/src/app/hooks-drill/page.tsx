import Link from "next/link";

const ROUNDS = [
  {
    href: "/hooks-drill/round-1",
    title: "Ronde 1 — Fondasi Klik & DOM",
    tags: "useState (angka) · useRef",
    level: "Mudah",
  },
  {
    href: "/hooks-drill/round-2",
    title: "Ronde 2 — Teks Live & Efek Pertama",
    tags: "useState (teks/boolean) · useEffect (document.title)",
    level: "Mudah → Sedang",
  },
  {
    href: "/hooks-drill/round-3",
    title: "Ronde 3 — Array & Timer Cleanup",
    tags: "useState (array) · useEffect (setInterval + cleanup)",
    level: "Mudah → Sedang",
  },
  {
    href: "/hooks-drill/round-4",
    title: "Ronde 4 — URL State & Context Dasar",
    tags: "useRouter · useSearchParams · useContext",
    level: "Mudah → Sedang",
  },
  {
    href: "/hooks-drill/round-5",
    title: "Ronde 5 — Custom Hook & Reducer Pertama",
    tags: "useToggle (custom hook) · useReducer dasar",
    level: "Mudah → Menantang",
  },
  {
    href: "/hooks-drill/round-6",
    title: "Ronde 6 — Reducer Payload & Final Combo",
    tags: "useReducer (payload) · useContext + useReducer",
    level: "Sedang → Boss",
  },
  {
    href: "/hooks-drill/extra",
    title: "Extra Hooks Drill",
    tags: "Necessary Hooks",
    level: "Sedang → Boss",
  },
];

export default function HooksDrillHome() {
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Hooks Drill Lab</h1>
        <p className="text-sm opacity-75">
          Latihan berjenjang dan selang-seling dari paling mudah sampai mahir.
          Ikuti checklist di <code>src/app/hooks-drill/CHALLENGES.md</code>.
        </p>
      </div>

      <ul className="space-y-3">
        {ROUNDS.map((round) => (
          <li key={round.href}>
            <Link
              href={round.href}
              className="block rounded-lg border p-4 transition hover:bg-black/5 dark:hover:bg-white/5"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-semibold">{round.title}</h2>
                <span className="rounded border px-2 py-0.5 text-xs opacity-75">
                  {round.level}
                </span>
              </div>
              <p className="mt-1 text-sm opacity-75">{round.tags}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
