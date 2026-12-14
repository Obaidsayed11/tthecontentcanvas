import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import { ScribbleCircle } from "@/components/visuals/Doodles";
import Poster from "@/components/visuals/Poster";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="gutter relative grid min-h-[100svh] place-items-center overflow-clip pb-16 pt-[calc(var(--header-h)+3rem)]">
      <div aria-hidden="true" className="pointer-events-none absolute right-[6vw] top-[18vh] hidden w-[16vw] rotate-6 md:block">
        <Poster variant="quote" tone="terracotta" headline="This page went *off-canvas*." className="aspect-[4/5] w-full lift" compact />
      </div>
      <div className="relative z-10 max-w-3xl text-center">
        <p className="eyebrow text-brick">Error 404</p>
        <h1 className="display mt-6 text-[clamp(3.4rem,11vw,9rem)]">
          Off the{" "}
          <span className="relative inline-block">
            canvas.
            <ScribbleCircle aria-hidden="true" className="absolute -inset-x-[10%] -inset-y-[14%] h-[128%] w-[120%] text-terracotta" strokeWidth={2.5} />
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-charcoal/85">
          The page you&apos;re looking for has moved, or never existed. Let&apos;s get you back to the good stuff.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/">Back home</Button>
          <Button href="/work" variant="outline">
            See our work
          </Button>
        </div>
      </div>
    </section>
  );
}
