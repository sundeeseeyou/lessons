"use client";

import { useContext } from "react";
import { ColorContext } from "./ColorContext";

export default function ColorReader() {
  const { color } = useContext(ColorContext);

  return (
    <>
      {color && (
        <div
          className={`flex justify-center items-center font-bold uppercase w-full p-8 text-white text-3xl ${color === "red" ? "bg-red-500" : color === "blue" ? "bg-blue-500" : color === "green" ? "bg-green-500" : "bg-gray-500"}`}
        >
          {color}
        </div>
      )}
    </>
  );
}
