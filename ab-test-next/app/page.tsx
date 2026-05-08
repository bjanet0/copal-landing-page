import { FinalCTA } from "@/components/FinalCTA";
import { Hero } from "@/components/Hero";
import { Lifestyle } from "@/components/Lifestyle";
import { Navbar } from "@/components/Navbar";
import { Positioning } from "@/components/Positioning";
import { Product } from "@/components/Product";
import { Ritual } from "@/components/Ritual";
import { SocialProof } from "@/components/SocialProof";
import { VisualBreak } from "@/components/VisualBreak";

export default function Page() {
  return (
    <main className="bg-navy text-white">
      <Navbar />
      <Hero />
      <Ritual />
      <Product />
      <VisualBreak />
      <Positioning />
      <Lifestyle />
      <SocialProof />
      <FinalCTA />
    </main>
  );
}
