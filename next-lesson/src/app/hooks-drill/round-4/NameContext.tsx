"use client";


import { createContext, useState, type ReactNode } from "react";

type NameValue = {
  name: string;
  setName: (name: string) => void;
}
export const NameContext = createContext<NameValue>({
  name: "",
  setName: () => { }
}
);

export function NameProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState("Guest");

  return <NameContext value={{ name, setName }}>{children}</NameContext>;
}
