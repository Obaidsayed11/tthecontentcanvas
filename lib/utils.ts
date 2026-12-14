import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function absoluteUrl(path = "/") {
  // imported lazily to keep this file dependency-free for client bundles
  const base = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.example.com").replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export const pad2 = (n: number) => String(n).padStart(2, "0");
