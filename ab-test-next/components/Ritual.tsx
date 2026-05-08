import Image from "next/image";
import { Reveal } from "@/components/Reveal";

const steps = [
  {
    title: "Pour",
    image: "/ab-homepage/ritual-pour-generated.png",
  },
  {
    title: "Let it sit for 30 seconds",
    image: "/ab-homepage/hero-video-poster.png",
  },
  {
    title: "Sip slowly",
    image: "/ab-homepage/lifestyle-scene-generated.png",
  },
];

export function Ritual() {
  return (
    <section id="ritual" className="section-shell">
      <div className="section-inner">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-gold/80">The Ritual</p>
          <h2 className="headline-tight mt-4 font-serif text-4xl md:text-5xl">
            A different way to drink tequila.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal
              key={step.title}
              delay={index * 0.08}
              className="rounded-[28px] border border-white/10 bg-white/[0.03] p-4 text-center"
            >
              <div className="relative overflow-hidden rounded-[22px]">
                <Image
                  src={step.image}
                  alt={step.title}
                  width={1024}
                  height={1536}
                  className="h-72 w-full object-cover"
                />
              </div>
              <p className="mt-6 text-lg text-white">{step.title}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center text-sm text-neutral-300">
          Some things only show up when you slow down.
        </Reveal>
      </div>
    </section>
  );
}
