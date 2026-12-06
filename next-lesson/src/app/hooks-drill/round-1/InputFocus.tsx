"use client";

import { useRef } from "react";
import { PiEyeBold } from "react-icons/pi";

export default function InputFocus() {
  const focus = useRef<HTMLInputElement>(null);

  return (
    <div className="flex flex-col gap-8 justify-center items-center">
      <input
        type="text"
        ref={focus}
        placeholder="Click the button to focus"
        className="bg-gray-100 focus-visible:border-blue-900 px-3 py-2 w-full"
      />
      <button
        type="button"
        onClick={() => focus.current?.focus()}
        className="flex justify-center items-center w-8 h-8 bg-gray-300 rounded-md"
      >
        <PiEyeBold />
      </button>
    </div>
  );
}
