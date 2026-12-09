"use client";

import { useContext } from "react";
import { ColorContext } from "./ColorContext";

export default function ColorReader() {
  const { color } = useContext(ColorContext);

  return (
    <>
      {color && (
        <div
          className={`flex justify-center items-center w-full p-8 bg-gray-500`}
        >
          {color}
        </div>
      )}
    </>
  );
}
