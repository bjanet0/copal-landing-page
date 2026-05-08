import Image from "next/image";
import { Reveal } from "@/components/Reveal";

const bullets = [
  "No additives. No shortcuts.",
  "Aged in American whiskey barrels",
  "Designed for a slower pour",
];

export function Product() {
  return (
    <section id="product" className="section-shell">
      <div className="section-inner grid items-center gap-12 md:grid-cols-2">
        <Reveal className="relative flex justify-center">
          <div className="absolute inset-x-[18%] top-[20%] h-40 rounded-full bg-gold/10 blur-3xl" />
          <Image
            src="/ab-homepage/Bottle.png"
            alt="Copal 22 Reposado bottle"
            width={818}
            height={1012}
            className="relative z-10 w-[320px] md:w-[380px]"
          />
        </Reveal>

        <Reveal className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.28em] text-gold/80">Reposado</p>
          <h2 className="headline-tight mt-4 font-serif text-3xl md:text-4xl">
            Built for sipping. Not mixing.
          </h2>
          <ul className="mt-6 space-y-3 text-neutral-300">
            {bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          <a href="#final-cta" className="gold-button mt-8">
            Shop Reposado
          </a>
        </Reveal>
      </div>
    </section>
  );
}
