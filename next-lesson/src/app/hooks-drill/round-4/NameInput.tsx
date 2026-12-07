"use client";

import { useContext } from "react";
import { NameContext } from "./NameContext";

export default function NameInput() {
  const { name, setName } = useContext(NameContext);

  return (
    <input type="text" value={name} onChange={(e) => setName(e.currentTarget.value)} className="px-3 py-1 bg-white" />
  )
}
