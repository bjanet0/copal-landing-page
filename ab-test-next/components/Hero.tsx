"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section
      id="top"
      className="grain-overlay relative flex min-h-screen items-center overflow-hidden bg-hero-noise px-5 pt-28 md:px-8"
    >
      <motion.div
        className="absolute inset-0 opacity-60"
        animate={{
          backgroundPosition: ["0% 0%", "100% 50%", "0% 100%"],
        }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}
        style={{
          backgroundImage:
            "url('/ab-homepage/abstract-motion-generated.png'), radial-gradient(circle at 50% 20%, rgba(240,194,0,0.18), transparent 34%)",
          backgroundSize: "cover, auto",
          backgroundPosition: "center, center",
        }}
      />

      <div className="section-inner relative grid min-h-[calc(100vh-7rem)] items-center gap-14 py-12 md:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative z-10"
        >
          <span className="mb-5 block text-xs uppercase tracking-[0.32em] text-gold/80">
            Reposado for the slow pour
          </span>
          <h1 className="headline-tight max-w-xl font-serif text-5xl md:text-7xl">
            Tequila, made to sip.
          </h1>
          <p className="mt-4 max-w-md text-base text-neutral-300 md:text-lg">
            A smooth, additive-free reposado aged in American whiskey barrels.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <a href="#product" className="gold-button">
              Shop Reposado
            </a>
            <a href="#ritual" className="soft-link">
              The Ritual →
            </a>
          </div>
        </motion.div>

        <div className="relative flex items-center justify-center">
          <div className="absolute inset-x-[14%] top-[14%] h-[58%] rounded-full bg-gold/12 blur-3xl" />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.5, ease: "easeInOut", repeat: Infinity }}
            className="relative z-10"
          >
            <Image
              src="/ab-homepage/Bottle.png"
              alt="Copal 22 bottle"
              width={818}
              height={1012}
              priority
              className="mx-auto w-[290px] drop-shadow-[0_28px_65px_rgba(0,0,0,0.45)] md:w-[360px]"
            />
          </motion.div>
          <Image
            src="/ab-homepage/hero-bottle-generated.png"
            alt=""
            width={1024}
            height={1536}
            className="absolute right-0 top-1/2 hidden w-[230px] -translate-y-1/2 rounded-sm object-cover opacity-50 shadow-glow lg:block"
          />
        </div>
      </div>
    </section>
  );
}
