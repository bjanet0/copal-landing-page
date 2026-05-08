import { Reveal } from "@/components/Reveal";

export function Positioning() {
  return (
    <section className="section-shell">
      <Reveal className="section-inner max-w-xl text-center">
        <p className="text-neutral-400">Most tequila is made to be mixed.</p>
        <p className="headline-tight mt-2 font-serif text-3xl text-white md:text-4xl">This isn’t.</p>
        <p className="mt-4 text-sm text-neutral-300">
          Copal 22 is crafted to be sipped slowly, intentionally.
        </p>
      </Reveal>
    </section>
  );
}
