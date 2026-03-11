"use client";

import { useEffect, useState } from "react";
import { bannerMessages } from "@/lib/copy";

export function Banner() {
  const [message, setMessage] = useState(bannerMessages[0]);

  useEffect(() => {
    setMessage(
      bannerMessages[Math.floor(Math.random() * bannerMessages.length)]
    );
  }, []);

  return (
    <div className="bg-foreground text-background">
      <div className="mx-auto flex h-8 max-w-5xl items-center justify-center px-6">
        <p className="font-mono text-xs tracking-wide">{message}</p>
      </div>
    </div>
  );
}
