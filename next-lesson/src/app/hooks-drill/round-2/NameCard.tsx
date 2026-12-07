"use client";

import { useState } from "react";

export default function NameCard() {
  const [name, setName] = useState("");
  const [isVip, setIsVip] = useState(false);
  const placeHolder = "...";

  return (
    <section className="flex flex-col gap-8">
      <article className="flex flex-row justify-between items-center gap-4">
        <input
          type="text"
          placeholder="Please input fullname"
          className="bg-white px-3 py-2 w-3/4"
          onChange={(evt) => setName(evt.target.value)}
          value={name}
        />
        <button
          type="button"
          onClick={() => setIsVip(!isVip)}
          className="bg-black px-3 py-2 text-white w-1/4"
        >
          {isVip ? "VIP: ON" : "VIP: OFF"}
        </button>
      </article>
      <div
        className={` relative flex flex-col justify-start items-start px-8 p-8  ${isVip ? "bg-amber-100" : "bg-white"} aspect-3/2 rounded-xl border border-gray-300 transition-colors duration-700 ease-in-out`}
      >
        <h3 className="text-2xl font-bold">{name ? name : `${placeHolder}`}</h3>
        {isVip && (
          <p className="px-2 border border-amber-400 font-bold rounded-full text-white bg-amber-400 absolute right-8 top-8">
            VIP
          </p>
        )}
      </div>
    </section>
  );
}
