import { Reveal } from "@/components/Reveal";
import { V2Hero } from "@/components/v2/V2Hero";
import Image from "next/image";

const shopHref = process.env.NEXT_PUBLIC_COPAL_SHOP_URL ?? "/products/reposado";

const ritualSteps = [
  {
    step: "01",
    title: "Pour",
    detail: "Give it room to open up.",
  },
  {
    step: "02",
    title: "Wait 30 seconds",
    detail: "Let the whiskey-barrel warmth settle in.",
  },
  {
    step: "03",
    title: "Sip",
    detail: "Slow enough to notice the finish.",
  },
];

const productBullets = [
  "No additives",
  "Whiskey barrel aged",
  "Built for sipping",
];

export default function V2Page() {
  return (
    <main className="v2-shell text-white">
      <V2Hero shopHref={shopHref} />

      <section id="ritual" className="v2-section">
        <div className="v2-container">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="v2-kicker">The Ritual</p>
            <h2 className="v2-headline mt-4 text-5xl md:text-7xl">
              Some things only show up when you slow down.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
            {ritualSteps.map((step, index) => (
              <Reveal
                key={step.step}
                delay={index * 0.08}
                className="v2-panel p-6 md:p-8"
              >
                <p className="text-xs tracking-[0.3em] text-gold/80">{step.step}</p>
                <h3 className="v2-copy mt-10 text-2xl font-medium text-white">
                  {step.title}
                </h3>
                <p className="v2-copy mt-3 max-w-[18ch] text-sm leading-6 text-white/66">
                  {step.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="product" className="v2-section pt-8 md:pt-12">
        <div className="v2-container grid items-center gap-10 md:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="relative flex justify-center">
            <div className="absolute top-1/3 h-40 w-40 rounded-full bg-gold/15 blur-3xl md:h-56 md:w-56" />
            <Image
              src="/ab-homepage/Bottle.png"
              alt="Copal 22 Reposado bottle"
              width={818}
              height={1012}
              className="relative z-10 w-[250px] drop-shadow-[0_28px_85px_rgba(0,0,0,0.55)] md:w-[360px]"
            />
          </Reveal>

          <Reveal className="v2-panel p-7 md:p-10">
            <p className="v2-kicker">Reposado</p>
            <h2 className="v2-headline mt-4 text-4xl md:text-6xl">
              Modern tequila for a slower pour.
            </h2>
            <div className="mt-8 space-y-4">
              {productBullets.map((bullet) => (
                <div
                  key={bullet}
                  className="flex items-center justify-between gap-4 border-b border-white/10 pb-4"
                >
                  <span className="v2-copy text-lg text-white/92">{bullet}</span>
                  <span className="h-2 w-2 rounded-full bg-gold" />
                </div>
              ))}
            </div>
            <a href={shopHref} className="gold-button mt-8">
              Shop Reposado
            </a>
          </Reveal>
        </div>
      </section>

      <section aria-hidden="true" className="relative h-[62vh] min-h-[420px] overflow-hidden">
        <video
          className="h-full w-full scale-[1.03] object-cover opacity-80"
          autoPlay
          muted
          loop
          playsInline
          poster="/ab-homepage/hero-video-poster.png"
        >
          <source src="/ab-homepage/copal-hero-loop.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,14,22,0.45),rgba(10,14,22,0.08),rgba(10,14,22,0.65))]" />
      </section>

      <section className="v2-section">
        <Reveal className="v2-container text-center">
          <p className="v2-copy text-lg text-white/52 md:text-xl">
            Most tequila is made to be mixed.
          </p>
          <h2 className="v2-headline mt-3 text-6xl md:text-8xl">This isn’t.</h2>
        </Reveal>
      </section>

      <section className="v2-section pt-0">
        <div className="v2-container grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="v2-panel overflow-hidden">
            <Image
              src="/ab-homepage/lifestyle-scene-generated.png"
              alt="Copal 22 served in a quiet, intentional setting"
              width={1536}
              height={1024}
              className="h-[420px] w-full object-cover md:h-[560px]"
            />
          </Reveal>

          <Reveal className="flex flex-col justify-between gap-4">
            <div className="v2-panel overflow-hidden">
              <Image
                src="/ab-homepage/ritual-pour-generated.png"
                alt="Pouring Copal 22"
                width={1024}
                height={1536}
                className="h-[260px] w-full object-cover md:h-[280px]"
              />
            </div>
            <div className="v2-panel p-7 md:p-10">
              <p className="v2-kicker">Quiet Over Loud</p>
              <h2 className="v2-headline mt-4 text-4xl md:text-5xl">
                Not for shots. Not for noise.
              </h2>
              <p className="v2-copy mt-4 max-w-[30ch] text-sm leading-7 text-white/68 md:text-base">
                Built for nights that move slower, conversations that last longer,
                and a bottle worth returning to.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="v2-section">
        <Reveal className="v2-container">
          <div className="v2-panel px-7 py-10 text-center md:px-10 md:py-14">
            <p className="v2-headline mx-auto max-w-4xl text-4xl md:text-6xl">
              “Converts whiskey drinkers instantly.”
            </p>
            <p className="v2-copy mt-5 text-xs uppercase tracking-[0.32em] text-white/45">
              Verified customer
            </p>
          </div>
        </Reveal>
      </section>

      <section id="final-cta" className="v2-section pt-2 md:pt-6">
        <Reveal className="v2-container text-center">
          <p className="v2-kicker">Copal 22 Reposado</p>
          <h2 className="v2-headline mx-auto mt-4 max-w-4xl text-5xl md:text-7xl">
            Made for the moments that matter.
          </h2>
          <p className="v2-copy mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/62 md:text-base">
            A sipping tequila with whiskey-barrel depth and a cleaner finish.
          </p>
          <a href={shopHref} className="gold-button mt-8">
            Shop Reposado
          </a>
        </Reveal>
      </section>
    </main>
  );
}
