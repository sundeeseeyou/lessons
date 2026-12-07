"use client";

import { useState, useEffect } from "react";
import {
  PiArrowCounterClockwiseBold,
  PiPlayBold,
  PiPauseBold,
} from "react-icons/pi";

export default function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  return (
    <>
      <section className="flex flex-row justify-around items-center gap-4">
        <div className="flex justify-center items-center text-4xl w-2/3">
          {seconds}
        </div>
        <button
          type="button"
          className="flex justify-center items-center w-8 h-8 bg-gray-300 rounded-md hover:cursor-pointer active:scale-95"
          onClick={() => setRunning(true)}
        >
          <PiPlayBold />
        </button>

        <button
          type="button"
          className="flex justify-center items-center w-8 h-8 bg-gray-300 rounded-md hover:cursor-pointer active:scale-95"
          onClick={() => setRunning(false)}
        >
          <PiPauseBold />
        </button>
        <button
          type="button"
          className="flex justify-center items-center w-8 h-8 bg-gray-300 rounded-md hover:cursor-pointer active:scale-95"
          onClick={() => {
            setSeconds(0);
            setRunning(false);
          }}
        >
          <PiArrowCounterClockwiseBold />
        </button>
      </section>
    </>
  );
}
