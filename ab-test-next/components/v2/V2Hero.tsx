"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type V2HeroProps = {
  shopHref: string;
};

export function V2Hero({ shopHref }: V2HeroProps) {
  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden px-5 pb-10 pt-6 md:px-8 md:pb-14"
    >
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover opacity-34"
          autoPlay
          muted
          loop
          playsInline
          poster="/ab-homepage/hero-video-poster.png"
        >
          <source src="/ab-homepage/copal-hero-loop.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(240,194,0,0.22),transparent_22%),linear-gradient(100deg,rgba(8,10,16,0.86)_0%,rgba(8,10,16,0.54)_48%,rgba(8,10,16,0.38)_100%),linear-gradient(180deg,rgba(8,10,16,0.22)_0%,rgba(8,10,16,0.46)_100%)]" />
      </div>

      <header className="v2-container relative z-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/ab-homepage/copal-logo-white.png"
            alt="Copal 22"
            width={40}
            height={40}
            className="h-10 w-10"
          />
          <span className="v2-copy text-xs uppercase tracking-[0.34em] text-white/88">
            Copal 22
          </span>
        </a>
        <a href={shopHref} className="v2-copy text-xs uppercase tracking-[0.26em] text-white/66 transition hover:text-white">
          Shop
        </a>
      </header>

      <div className="v2-container relative z-10 grid min-h-[calc(100vh-6rem)] items-end gap-10 pb-2 pt-16 md:grid-cols-[0.95fr_1.05fr] md:items-center md:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-[640px]"
        >
          <p className="v2-kicker">A modern sipping tequila</p>
          <h1 className="v2-headline mt-5 max-w-[9ch] text-[4.25rem] sm:text-[5.5rem] md:text-[7.5rem]">
            Tequila, made to sip.
          </h1>
          <p className="v2-copy mt-5 max-w-md text-base leading-7 text-white/74 md:text-lg">
            A smooth, additive-free reposado aged in American whiskey barrels.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={shopHref} className="gold-button">
              Shop Reposado
            </a>
            <a href="#ritual" className="v2-copy text-sm text-white/72 underline underline-offset-4 transition hover:text-white">
              Explore the ritual
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: "easeOut" }}
          className="relative flex justify-center md:justify-end"
        >
          <div className="absolute bottom-10 h-32 w-32 rounded-full bg-gold/20 blur-3xl md:bottom-24 md:h-56 md:w-56" />
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10"
          >
            <Image
              src="/ab-homepage/Bottle.png"
              alt="Copal 22 Reposado bottle"
              width={818}
              height={1012}
              priority
              className="w-[250px] drop-shadow-[0_34px_90px_rgba(0,0,0,0.62)] sm:w-[300px] md:w-[395px]"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
