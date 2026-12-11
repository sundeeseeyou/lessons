"use client";

import { useContext } from "react";
import { ColorContext } from "./ColorContext";

const btns = [
  {
    id: 1,
    color: "blue",
    label: "Blue",
  },
  {
    id: 2,
    color: "red",
    label: "Red",
  },
  {
    id: 3,
    color: "green",
    label: "Green",
  },
];

export default function ColorButton() {
  const { setColor } = useContext(ColorContext);

  return (
    <>
      <ul className="flex flex-row items-center gap-4">
        {btns.map((x) => (
          <li key={x.id} className="flex-1">
            <button
              type="button"
              onClick={() => setColor(x.color)}
              className={`w-full h-16 border border-gray-200 active:scale-[0.98] text-white rounded-md ${x.color === "blue" ? "bg-blue-500" : x.color === "red" ? "bg-red-500" : x.color === "green" ? "bg-green-500" : "bg-gray-500"}`}
            >
              {x.label}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
