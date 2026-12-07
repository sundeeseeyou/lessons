"use client";

import { useState } from "react";
import { PiTrashSimpleBold, PiCheckFatBold } from "react-icons/pi";

export default function Wishlist() {
  const [items, setItems] = useState<string[]>([]);
  const [wish, setWish] = useState("");

  function addHandler() {
    if (!wish.trim()) return;
    setItems([...items, wish]);
    setWish("");
  }

  return (
    <div className="flex flex-col justify-center items-center gap-10">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addHandler();
        }}
        className="flex flex-row justify-between items-center gap-4 w-full"
      >
        <input
          type="text"
          placeholder="Please insert a wish ..."
          className="bg-white px-3 py-2 w-3/4"
          onChange={(evt) => setWish(evt.target.value)}
          value={wish}
        />
        <button type="submit" className="bg-black px-3 py-2 text-white w-1/4">
          Add
        </button>
      </form>
      <section className="flex flex-col justify-start items-center gap-8 w-full">
        <ul className="w-full">
          {items.map((item, index) => (
            <li key={index}>
              <div className="flex flex-row items-center justify-between gap-4 border-b border-gray-300 py-3 ">
                <span className="flex flex-row justify-start items-center gap-2">
                  <PiCheckFatBold /> {item}
                </span>
                <button
                  type="button"
                  onClick={() => setItems(items.filter((_, i) => i !== index))}
                  className="text-red-600 font-bold text-lg"
                >
                  <PiTrashSimpleBold />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
