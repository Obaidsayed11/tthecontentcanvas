"use client";
/**
 * One art-directed "stage" per service. Each piece drops in with a staggered paper settle.
 * Decorative only (aria-hidden) — the service copy beside it carries the meaning.
 */
import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import type { ServiceVisual } from "@/content/services";
import { cn } from "@/lib/utils";
import Poster from "./Poster";
import { Heart, Sparkle, ScribbleCircle, SwoopArrow } from "./Doodles";
import { Lightbulb, Eye, SpeechBubble } from "./Illustrations";
import { Check, Code2, Mail, Sheet, FileInput } from "lucide-react";

const stage: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } };

function Piece({ children, className, rot = 0 }: { children: ReactNode; className?: string; rot?: number }) {
  const reduce = useReducedMotion();
  const v: Variants = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1, rotate: rot } }
    : {
        hidden: { opacity: 0, y: 60, rotate: rot * 3, scale: 0.9 },
        show: { opacity: 1, y: 0, rotate: rot, scale: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
      };
  return (
    <motion.div variants={v} className={cn("absolute", className)}>
      {children}
    </motion.div>
  );
}

const bg: Record<ServiceVisual, string> = {
  social: "bg-terracotta",
  content: "bg-mustard",
  strategy: "bg-sage",
  ads: "bg-brick",
  web: "bg-[#33312e]",
  software: "bg-parchment",
};

export default function ServiceVisualStage({ visual, className }: { visual: ServiceVisual; className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      className={cn("relative isolate overflow-hidden @container", bg[visual], className)}
      variants={stage}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="absolute inset-0 opacity-25 mix-blend-multiply [background-image:var(--grain)]" />
      {visual === "social" && <Social />}
      {visual === "content" && <Content />}
      {visual === "strategy" && <Strategy />}
      {visual === "ads" && <Ads />}
      {visual === "web" && <Web />}
      {visual === "software" && <Software />}
    </motion.div>
  );
}

function Social() {
  return (
    <>
      <Piece className="left-[33%] top-[8%] w-[36%]" rot={2}>
        <div className="aspect-[9/18] rounded-[3cqw] bg-charcoal p-[1.4cqw] lift">
          <div className="flex h-full flex-col gap-[1.6cqw] overflow-hidden rounded-[2cqw] bg-ivory p-[2cqw]">
            <div className="flex items-center gap-[2cqw]">
              <span className="size-[7cqw] rounded-full bg-[conic-gradient(var(--color-mustard),var(--color-terracotta),var(--color-mustard))] p-[0.5cqw]">
                <span className="block size-full rounded-full border-[0.5cqw] border-ivory bg-charcoal" />
              </span>
              <span className="flex-1 space-y-[1cqw]">
                <span className="block h-[1.2cqw] w-[70%] rounded-full bg-charcoal" />
                <span className="block h-[1cqw] w-[45%] rounded-full bg-charcoal/30" />
              </span>
            </div>
            <div className="grid grid-cols-3 gap-[0.6cqw]">
              {["bg-terracotta", "bg-mustard", "bg-charcoal", "bg-sage", "bg-terracotta", "bg-parchment", "bg-charcoal", "bg-mustard", "bg-terracotta", "bg-parchment", "bg-sage", "bg-charcoal"].map((c, i) => (
                <span key={i} className={cn("aspect-[4/5]", c)} />
              ))}
            </div>
          </div>
        </div>
      </Piece>
      <Piece className="left-[6%] top-[14%] w-[30%]" rot={-8}>
        <Poster variant="quote" tone="charcoal" headline="Post with a *point*." className="aspect-[4/5] w-full lift" compact />
      </Piece>
      <Piece className="right-[5%] top-[40%] w-[27%]" rot={7}>
        <Poster variant="reel" tone="charcoal" headline="Hook in *3s*." className="aspect-[9/16] w-full rounded-[2cqw] lift" compact />
      </Piece>
      <Piece className="right-[8%] top-[9%] flex gap-[2cqw]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-[8cqw] rounded-full bg-[conic-gradient(var(--color-mustard),var(--color-ivory),var(--color-mustard))] p-[0.6cqw]">
            <span className={cn("block size-full rounded-full border-[0.6cqw] border-terracotta", ["bg-sage", "bg-parchment", "bg-charcoal"][i])} />
          </span>
        ))}
      </Piece>
      <Piece className="bottom-[10%] left-[8%] w-[24%]" rot={-4}>
        <SpeechBubble label="love this!" className="w-full" />
      </Piece>
      <Piece className="bottom-[22%] left-[36%] w-[9%] text-ivory" rot={-10}>
        <Heart className="w-full" strokeWidth={3} />
      </Piece>
    </>
  );
}

function Content() {
  return (
    <>
      <Piece className="left-[5%] top-[18%] w-[34%]" rot={-10}>
        <Poster variant="quote" tone="terracotta" headline="Make it a *story*." className="aspect-[4/5] w-full lift" compact />
      </Piece>
      <Piece className="left-[28%] top-[10%] w-[40%]" rot={2}>
        <Poster variant="carousel" tone="parchment" headline="5 ideas for your *next* post" sub="1/5" className="aspect-[4/5] w-full lift" />
      </Piece>
      <Piece className="right-[5%] top-[26%] w-[27%]" rot={8}>
        <Poster variant="reel" tone="charcoal" headline="Behind the *canvas*." className="aspect-[9/16] w-full rounded-[2cqw] lift" compact />
      </Piece>
      <Piece className="bottom-[6%] left-[10%] w-[16%]" rot={-12}>
        <Lightbulb className="w-full" />
      </Piece>
      <Piece className="bottom-[10%] left-[34%] text-charcoal" rot={-3}>
        <p className="font-hand text-[6cqw] leading-none">one idea, every format</p>
        <SwoopArrow className="mt-[1cqw] w-[30cqw]" strokeWidth={3} />
      </Piece>
    </>
  );
}

function Strategy() {
  const swatches = ["bg-ivory", "bg-terracotta", "bg-mustard", "bg-charcoal", "bg-sage-deep"];
  return (
    <>
      <Piece className="left-[7%] top-[9%] w-[48%]" rot={-3}>
        <div className="aspect-[4/5] bg-ivory p-[4cqw] text-charcoal lift">
          <p className="eyebrow text-[2cqw] text-brick">Brand sheet — 01</p>
          <p className="mt-[2cqw] font-serif text-[22cqw] leading-[0.8]">Aa</p>
          <p className="display mt-[2cqw] text-[5cqw]">Display / Serif / Sans</p>
          <div className="mt-[4cqw] flex gap-[1.5cqw]">
            {swatches.map((s) => (
              <span key={s} className={cn("aspect-square flex-1 rounded-full border border-charcoal/20", s)} />
            ))}
          </div>
        </div>
      </Piece>
      <Piece className="right-[6%] top-[24%] w-[42%]" rot={4}>
        <div className="aspect-square bg-bone p-[3cqw] text-charcoal lift">
          <div className="relative size-full">
            <span className="absolute left-1/2 top-0 h-full w-px bg-charcoal/40" />
            <span className="absolute left-0 top-1/2 h-px w-full bg-charcoal/40" />
            {[
              ["Premium", "left-1/2 top-0 -translate-x-1/2"],
              ["Everyday", "left-1/2 bottom-0 -translate-x-1/2"],
              ["Classic", "left-0 top-1/2 -translate-y-[130%]"],
              ["Bold", "right-0 top-1/2 -translate-y-[130%]"],
            ].map(([t, pos]) => (
              <span key={t} className={cn("absolute bg-bone px-[0.8cqw] text-[2.2cqw] font-bold uppercase tracking-wider", pos)}>
                {t}
              </span>
            ))}
            <span className="absolute left-[66%] top-[26%] size-[3.2cqw] rounded-full bg-terracotta" />
            <ScribbleCircle className="absolute left-[56%] top-[18%] h-[18%] w-[30%] text-terracotta" strokeWidth={3} />
            <span className="font-hand absolute left-[54%] top-[38%] text-[4cqw]">you, here</span>
            {[["20%", "62%"], ["34%", "76%"], ["72%", "70%"], ["24%", "30%"]].map(([l, t]) => (
              <span key={l + t} className="absolute size-[2cqw] rounded-full bg-charcoal/40" style={{ left: l, top: t }} />
            ))}
          </div>
        </div>
      </Piece>
      <Piece className="bottom-[7%] left-[12%] w-[46%]" rot={-2}>
        <p className="bg-charcoal px-[3cqw] py-[2cqw] font-serif text-[4.6cqw] italic leading-tight text-ivory lift">
          “Who are we for, and why should they care?”
        </p>
      </Piece>
      <Piece className="right-[10%] top-[6%] w-[8%] text-charcoal" rot={0}>
        <Sparkle className="w-full" strokeWidth={3} />
      </Piece>
    </>
  );
}

function Ads() {
  return (
    <>
      <Piece className="left-[6%] top-[8%] w-[46%]" rot={-3}>
        <Poster variant="ad" tone="parchment" headline="Made to be *clicked*." className="aspect-[4/5] w-full lift" />
      </Piece>
      <Piece className="right-[6%] top-[12%] w-[42%]" rot={3}>
        <div className="bg-ivory p-[3cqw] text-charcoal lift">
          <p className="eyebrow text-[2cqw] text-brick">Audience</p>
          <div className="mt-[2cqw] flex flex-wrap gap-[1.2cqw]">
            {["Interests", "Lookalike", "Retargeting", "Location", "Age range"].map((c, i) => (
              <span key={c} className={cn("rounded-full border px-[2cqw] py-[0.8cqw] text-[2.4cqw] font-semibold", i < 3 ? "border-charcoal bg-charcoal text-ivory" : "border-charcoal/30")}>
                {c}
              </span>
            ))}
          </div>
        </div>
      </Piece>
      <Piece className="bottom-[10%] right-[6%] w-[48%]" rot={-2}>
        <div className="bg-bone p-[3cqw] text-charcoal lift">
          <p className="eyebrow text-[2cqw] text-brick">Creative test</p>
          {[
            ["Hook A — the question", "w-[46%] bg-charcoal/40", false],
            ["Hook B — the bold claim", "w-[82%] bg-terracotta", true],
          ].map(([label, bar, win]) => (
            <div key={label as string} className="mt-[2.4cqw]">
              <div className="flex items-center justify-between text-[2.5cqw] font-semibold">
                <span>{label as string}</span>
                {win && <Check className="size-[3.4cqw] text-brick" strokeWidth={3} />}
              </div>
              <div className="mt-[1cqw] h-[2cqw] rounded-full bg-charcoal/10">
                <div className={cn("h-full rounded-full", bar as string)} />
              </div>
            </div>
          ))}
          <p className="font-hand mt-[2cqw] text-[3.6cqw]">keep B, test a new C</p>
        </div>
      </Piece>
      <Piece className="bottom-[8%] left-[12%] w-[30%]" rot={-8}>
        <Eye className="w-full" />
      </Piece>
    </>
  );
}

function Web() {
  return (
    <>
      <Piece className="left-[5%] top-[10%] w-[78%]" rot={-1}>
        <Poster variant="browser" tone="charcoal" headline="Your website, but *unforgettable*." sub="yourbrand.com" className="aspect-[16/11] w-full rounded-[1.5cqw] bg-transparent" />
      </Piece>
      <Piece className="bottom-[8%] right-[6%] w-[24%]" rot={4}>
        <div className="aspect-[9/18] rounded-[3cqw] bg-ivory p-[1.2cqw] lift">
          <div className="flex h-full flex-col gap-[1.4cqw] overflow-hidden rounded-[2cqw] bg-bone p-[2cqw] text-charcoal">
            <span className="h-[1cqw] w-[50%] rounded-full bg-charcoal" />
            <span className="display text-[6cqw] leading-[0.9]">Every brand has a story.</span>
            <span className="mt-auto h-[16cqw] bg-terracotta" />
            <span className="h-[4cqw] rounded-full bg-charcoal" />
          </div>
        </div>
      </Piece>
      <Piece className="bottom-[10%] left-[8%] text-ivory" rot={-4}>
        <p className="font-hand text-[5.4cqw] leading-none">fast · responsive · findable</p>
      </Piece>
      <Piece className="bottom-[16%] left-[46%] rounded-[1.2cqw] bg-mustard px-[2.4cqw] py-[1.2cqw] text-[2.4cqw] font-bold text-charcoal lift" rot={-6}>
        {"<main> semantic </main>"}
      </Piece>
    </>
  );
}

function Software() {
  const nodes = [
    { icon: FileInput, label: "Enquiry form" },
    { icon: Sheet, label: "Auto-sorted" },
    { icon: Mail, label: "Team notified" },
  ];
  return (
    <>
      <Piece className="left-[5%] top-[8%] w-[60%]" rot={-2}>
        <Poster variant="app" tone="parchment" headline="Less *busywork*." className="aspect-[4/3] w-full bg-transparent" />
      </Piece>
      <Piece className="right-[5%] top-[18%] w-[38%]" rot={4}>
        <div className="rounded-[1.6cqw] bg-charcoal p-[3cqw] font-mono text-[2.4cqw] leading-[1.7] text-ivory/90 lift">
          <div className="mb-[1.6cqw] flex items-center gap-[1.4cqw] text-mustard">
            <Code2 className="size-[3.4cqw]" /> automate.ts
          </div>
          <p><span className="text-terracotta">on</span>(<span className="text-mustard">&quot;enquiry&quot;</span>, lead =&gt; {"{"}</p>
          <p className="pl-[3cqw]">sheet.<span className="text-sage">add</span>(lead)</p>
          <p className="pl-[3cqw]">team.<span className="text-sage">notify</span>(lead)</p>
          <p>{"})"}</p>
        </div>
      </Piece>
      <Piece className="bottom-[8%] left-[8%] right-[8%] flex items-center justify-between gap-[1cqw]" rot={0}>
        {nodes.map(({ icon: Icon, label }, i) => (
          <div key={label} className="flex flex-1 items-center gap-[1cqw]">
            <span className="flex flex-1 items-center gap-[1.4cqw] rounded-[1.4cqw] bg-ivory px-[2cqw] py-[1.8cqw] text-[2.4cqw] font-bold text-charcoal lift">
              <Icon className="size-[3.4cqw] shrink-0 text-brick" /> {label}
            </span>
            {i < nodes.length - 1 && <span className="h-[0.4cqw] w-[4cqw] shrink-0 bg-charcoal" />}
          </div>
        ))}
      </Piece>
    </>
  );
}
