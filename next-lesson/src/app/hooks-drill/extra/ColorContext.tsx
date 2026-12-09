"use client";

import { createContext, useState, type ReactNode } from "react";

type ColorValue = {
  color: string;
  setColor: (name: string) => void;
};

export const ColorContext = createContext<ColorValue>({
  color: "gray",
  setColor: () => {},
});

export function ColorProvider({ children }: { children: ReactNode }) {
  const [color, setColor] = useState("gray");

  return <ColorContext value={{ color, setColor }}>{children}</ColorContext>;
}
