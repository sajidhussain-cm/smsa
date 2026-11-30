"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Motion layer for the public site: one hero entrance on load, then
// sections rise gently as they scroll into view. Everything is a
// gsap.from() — if this code never runs, the page is simply visible.
// prefers-reduced-motion turns the whole layer off.
export default function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.05,
      });
      tl.from(".hero-eyebrow", { y: 14, autoAlpha: 0, duration: 0.55 })
        .from(".hero h1", { y: 36, autoAlpha: 0, duration: 0.85 }, "-=0.3")
        .from(".hero-sub", { y: 20, autoAlpha: 0, duration: 0.6 }, "-=0.5")
        .from(
          ".hero-ctas, .hero-note",
          { y: 16, autoAlpha: 0, duration: 0.55, stagger: 0.1 },
          "-=0.35"
        )
        .from(
          ".ad-stack > *",
          { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.12 },
          "-=0.55"
        )
        .from(
          ".hero-stats > div",
          { y: 18, autoAlpha: 0, duration: 0.5, stagger: 0.08 },
          "-=0.4"
        );

      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 26,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Webfonts swap layout heights; recalculate trigger positions
      // once they (and the full page) have settled.
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }
      window.addEventListener("load", () => ScrollTrigger.refresh());
    }, document.body);

    return () => ctx.revert();
  }, []);

  return null;
}
