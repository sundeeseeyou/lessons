"use client";

import { useContext } from "react";
import { NameContext } from "./NameContext";

export default function NameBadge() {
  const { name } = useContext(NameContext);

  return (
    <>
      <p>Hello, {name}</p>
    </>
  );
}
