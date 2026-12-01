"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBox() {
  const [input, setInput] = useState("");
  const router = useRouter();

  return (
    <div className="flex flex-row justify-between items-center gap-4 px-8 py-6 bg-base rounded-xl border border-line">
      <p className="font-bold">Search Term: {input}</p>
      <input
        onChange={(e) => {
          setInput(e.target.value);
          router.replace("/?q=" + encodeURIComponent(e.target.value));
        }}
        type="text"
        name="name-input"
        id="name-input"
        value={input}
        placeholder="Silakan cari"
        className="text-foreground border border-line py-2 px-3 rounded-md focus:ring-1 focus:ring-blue-600"
      />
    </div>
  );
}
