"use client";

import Image from "next/image";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";

export function Navbar() {
  const { scrollY } = useScroll();
  const background = useTransform(
    scrollY,
    [0, 80],
    ["rgba(20, 26, 43, 0)", "rgba(20, 26, 43, 0.72)"],
  );
  const blur = useTransform(scrollY, [0, 80], [0, 16]);
  const backdropFilter = useMotionTemplate`blur(${blur}px)`;

  return (
    <motion.header
      style={{ backgroundColor: background, backdropFilter }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10"
    >
      <div className="mx-auto flex max-w-site items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/ab-homepage/copal-logo-white.png"
            alt="Copal 22"
            width={36}
            height={36}
            className="h-9 w-9"
          />
          <span className="text-sm uppercase tracking-[0.28em] text-white/90">Copal 22</span>
        </a>
        <nav className="flex items-center gap-6 text-sm text-neutral-300">
          <a href="#product" className="transition hover:text-white">
            Shop
          </a>
          <a href="#ritual" className="transition hover:text-white">
            The Ritual
          </a>
          <a href="#final-cta" className="transition hover:text-white">
            Cart
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
