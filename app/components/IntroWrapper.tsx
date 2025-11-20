// components/IntroWrapper.tsx
"use client";

import { useEffect, useState } from "react";
import FirstLoadIntro from "./FirstLoadIntro";

export default function IntroWrapper({ children }: { children: React.ReactNode }) {
  const [showIntro, setShowIntro] = useState<boolean>(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const val = sessionStorage.getItem("introSeen");
      // show intro if it wasn't seen
      setShowIntro(val !== "true");
    } catch {
      setShowIntro(true);
    }
  }, []);

  if (!mounted) return null; // avoid hydration mismatch

  if (showIntro) {
    return (
      <FirstLoadIntro
        onComplete={() => {
          try {
            sessionStorage.setItem("introSeen", "true");
          } catch {}
          setShowIntro(false);
        }}
      />
    );
  }

  return <>{children}</>;
}
