"use client";
/**
 * Single registration point for GSAP + plugins (client only).
 * Import gsap from here, never from "gsap" directly, so plugins are always registered.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { CustomEase } from "gsap/CustomEase";
import { useEffect, useLayoutEffect } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase);
  // House eases: "paper" settles like a sheet landing on a desk; "ink" is a confident in-out.
  CustomEase.create("paper", "0.16, 1, 0.3, 1");
  CustomEase.create("ink", "0.65, 0, 0.35, 1");
  gsap.defaults({ ease: "paper", duration: 1 });
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export { gsap, ScrollTrigger, SplitText };
