import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import SelectedWork from "@/components/sections/SelectedWork";
import Services from "@/components/sections/Services";
import SocialUniverse from "@/components/sections/SocialUniverse";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import Why from "@/components/sections/Why";
import Testimonials from "@/components/sections/Testimonials";
import FinalCTA from "@/components/sections/FinalCTA";
import { testimonials } from "@/content/testimonials";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "The Content Canvas — Creative Marketing & Digital Solutions Studio",
  absoluteTitle: true,
  description:
    "Creative marketing and digital experience studio for social media management, Instagram content, reels, brand strategy, Meta Ads, websites and custom software.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Manifesto />
      <SelectedWork />
      <Services />
      <SocialUniverse />
      <About />
      <Process />
      <Why />
      <Testimonials items={testimonials} />
      <FinalCTA />
    </>
  );
}
