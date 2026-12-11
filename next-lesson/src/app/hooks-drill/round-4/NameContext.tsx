"use client";

import { createContext, useState, type ReactNode } from "react";

type NameValue = {
  name: string;
  setName: (name: string) => void;
};
export const NameContext = createContext<NameValue>({
  name: "gray",
  setName: () => {},
});

export function NameProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState("gray");

  return <NameContext value={{ name, setName }}>{children}</NameContext>;
}
