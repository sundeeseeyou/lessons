"use client";
import { useState } from "react";
import {
  PiArrowCounterClockwiseBold,
  PiMinusBold,
  PiPlusBold,
} from "react-icons/pi";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-row justify-around items-center gap-4">
      <button
        type="button"
        onClick={() => setCount(count - 1)}
        className="flex justify-center items-center w-8 h-8 bg-gray-300 rounded-md"
      >
        <PiMinusBold />
      </button>
      <p className="text-4xl">{count}</p>
      <button
        type="button"
        onClick={() => setCount(count + 1)}
        className="flex justify-center items-center w-8 h-8 bg-gray-300 rounded-md"
      >
        <PiPlusBold />
      </button>
      <button
        type="button"
        onClick={() => setCount(0)}
        className="flex justify-center items-center w-8 h-8 bg-gray-300 rounded-md"
      >
        <PiArrowCounterClockwiseBold />
      </button>
    </div>
  );
}
