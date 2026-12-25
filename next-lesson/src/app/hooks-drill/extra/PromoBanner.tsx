"use client";

import { useState, useEffect } from "react";
import { PiCaretRightBold, PiCaretLeftBold } from "react-icons/pi";

const promo = [
  {
    id: 1,
    heading: "Jangan lupa shalat ya ges",
    subheading: "Karena shalat tiang agama",
  },
  {
    id: 2,
    heading: "Rajin sedekah ya ges",
    subheading: "Karena sedekah membersihkan harta",
  },
  {
    id: 3,
    heading: "Berbakti sama Ortu ya ges",
    subheading: "Karena mereka paling berjasa",
  },
];

export default function PromoBanner() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const slide = setInterval(
      () => setIndex((i) => (i + 1) % promo.length),
      3000,
    );
    return () => clearInterval(slide);
  }, [paused]);

  return (
    <>
      <section
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="flex flex-col relative justify-center items-center bg-orange-100 border border-gray-300 rounded-md w-full aspect-2/1 px-4 py-3"
      >
        <h3 className="text-2xl font-bold mb-3">{promo[index].heading}</h3>
        <p className="text-lg mb-3">{promo[index].subheading}</p>
        <button
          type="button"
          onClick={() => setIndex((i) => (i + 1) % promo.length)}
          aria-label="Selanjutnya"
          className="text-4xl absolute right-4 hover:cursor-pointer"
        >
          <PiCaretRightBold aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setIndex((i) => (i - 1 + promo.length) % promo.length)}
          aria-label="Sebelumnya"
          className="text-4xl absolute left-4 hover:cursor-pointer"
        >
          <PiCaretLeftBold aria-hidden="true" />
        </button>
      </section>
    </>
  );
}
