"use client";
import { useState, useEffect } from "react";
import {
  PiArrowCounterClockwiseBold,
  PiMinusBold,
  PiPlusBold,
} from "react-icons/pi";

export default function TitleCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Klik ke-${count}`;
  }, [count]);

  return (
    <div className="flex flex-row justify-around items-center gap-4">
      <button
        type="button"
        onClick={() => setCount(count - 1)}
        className="flex justify-center items-center w-8 h-8 bg-gray-300 rounded-md disabled:opacity-50 hover:cursor-pointer disabled:cursor-not-allowed"
        disabled={count === 0}
      >
        <PiMinusBold />
      </button>
      <p className="text-4xl">{count}</p>
      <button
        type="button"
        onClick={() => setCount(count + 1)}
        className="flex justify-center items-center w-8 h-8 bg-gray-300 rounded-md hover:cursor-pointer "
      >
        <PiPlusBold />
      </button>
      <button
        type="button"
        onClick={() => setCount(0)}
        className="flex justify-center items-center w-8 h-8 bg-gray-300 rounded-md hover:cursor-pointer "
      >
        <PiArrowCounterClockwiseBold />
      </button>
    </div>
  );
}
