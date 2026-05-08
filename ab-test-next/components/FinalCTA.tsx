import { Reveal } from "@/components/Reveal";

export function FinalCTA() {
  return (
    <section id="final-cta" className="section-shell pt-10">
      <Reveal className="section-inner text-center">
        <p className="mx-auto max-w-xl font-serif text-4xl text-white md:text-6xl">
          Made for the moments that matter.
        </p>
        <a href="#product" className="gold-button mt-8">
          Shop Reposado
        </a>
      </Reveal>
    </section>
  );
}
