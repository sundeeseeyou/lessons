"use client";

import { useSearchParams } from "next/navigation";

export default function ActiveBox() {
  const current = useSearchParams().get("color");

  return (
    <>
      <div
        className={`flex flex-col justify-center items-center p-8 w-full font-bold text-white ${current === "red" ? "bg-red-500" : current === "blue" ? "bg-blue-500" : "bg-gray-200"}`}
      >
        {current}
      </div>
    </>
  );
}
