import { Hero } from "@/sections/home/Hero";
import { WhyChoose } from "@/sections/home/WhyChoose";
import { Process } from "@/sections/home/Process";
import { Solutions } from "@/sections/home/Solutions";
import { Comparison } from "@/sections/home/Comparison";
import { Testimonials } from "@/sections/home/Testimonials";
import { FaqPreview } from "@/sections/home/FaqPreview";
import { FinalCta } from "@/sections/home/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
  <WhyChoose />
  <Process />
  <Solutions />
  <Comparison />
  <Testimonials />
  <FaqPreview />
  <FinalCta />
    </>
  );
}
