"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBox() {
  const [input, setInput] = useState("");
  const router = useRouter();

  return (
    <div>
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
        className="text-foreground border border-line py-2 px-3 rounded-md focus:ring-1"
      />
    </div>
  );
}
