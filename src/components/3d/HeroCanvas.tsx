"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function HeroCanvas() {
  const [enable, setEnable] = useState(false);
  const [p, setP] = useState(0);
  const { scrollYProgress } = useScroll();
  useMotionValueEvent(scrollYProgress, "change", setP);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lowMem = ((navigator as any).deviceMemory ?? 8) <= 4;
    setEnable(!reduced && !lowMem && innerWidth >= 640);
  }, []);
  return (
    <div className="absolute inset-0 -z-0" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,#3A2A1E,#0E0C0A_70%)]" />
      {enable && <HeroScene scroll={p} />}
    </div>
  );
}
