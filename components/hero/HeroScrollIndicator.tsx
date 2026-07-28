"use client";

import { useEffect, useState } from "react";

export function HeroScrollIndicator({ ready }: { ready: boolean }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY < 72);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`scroll-indicator${ready ? " is-ready" : ""}${
        visible ? "" : " is-hidden"
      }`}
      aria-hidden="true"
    >
      <span>SCROLL TO ENTER</span>
      <i>
        <b />
      </i>
    </div>
  );
}
