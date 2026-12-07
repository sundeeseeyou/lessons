"use client";

import { useRouter, usePathname } from "next/navigation";

export default function Filter() {
  const path = usePathname();
  const router = useRouter();

  return (
    <>
      <section className="flex flex-row justify-around items-center gap-4">
        <button
          type="button"
          value="red"
          onClick={(e) =>
            router.replace(path + "?color=" + e.currentTarget.value)
          }
          className="px-4 py-2 bg-red-500"
        >
          Red
        </button>
        <button
          type="button"
          value="blue"
          onClick={(e) =>
            router.replace(path + "?color=" + e.currentTarget.value)
          }
          className="px-4 py-2 bg-blue-500"
        >
          Blue
        </button>
        <button
          type="button"
          onClick={() => router.replace(path)}
          className="px-4 py-2"
        >
          Reset
        </button>
      </section>
    </>
  );
}
