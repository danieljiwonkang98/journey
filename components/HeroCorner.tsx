"use client";

import HeroCornerTime from "@/components/HeroCornerTime";
import { useEffect, useEffectEvent, useState } from "react";

export default function HeroCorner() {
  const [visible, setVisible] = useState(true);

  const updateVisibility = useEffectEvent(() => {
    setVisible(window.scrollY < window.innerHeight);
  });

  useEffect(() => {
    const onScrollOrResize = () => updateVisibility();
    const frame = requestAnimationFrame(() => {
      updateVisibility();
    });

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  return (
    <div
      className="absolute inset-x-6 top-[88px] z-40 transition-opacity duration-300 sm:top-[104px] lg:fixed lg:inset-x-auto lg:top-6 lg:right-6 lg:z-50"
      style={{
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div className="flex items-center justify-between lg:flex-col lg:items-end lg:gap-0.5">
        <HeroCornerTime />
        <a
          href="mailto:daniel@startjourney.today"
          className="type-meta text-white hover:underline"
        >
          daniel@startjourney.today
        </a>
      </div>
    </div>
  );
}
