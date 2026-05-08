import Image from "next/image";
import { Reveal } from "@/components/Reveal";

const images = [
  "/ab-homepage/lifestyle-scene-generated.png",
  "/ab-homepage/abstract-motion-generated.png",
  "/ab-homepage/ritual-pour-generated.png",
];

export function Lifestyle() {
  return (
    <section className="section-shell pt-0">
      <div className="section-inner">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {images.map((image, index) => (
            <Reveal key={image} delay={index * 0.06} className="relative overflow-hidden rounded-[28px]">
              <Image
                src={image}
                alt=""
                width={1536}
                height={1024}
                className="h-[420px] w-full object-cover"
              />
              {index === 1 ? (
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-6">
                  <p className="max-w-[14ch] font-serif text-2xl text-white">
                    Made for the moments that matter.
                  </p>
                </div>
              ) : null}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
