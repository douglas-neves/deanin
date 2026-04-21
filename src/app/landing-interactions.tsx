"use client";

import { useEffect } from "react";

export function LandingInteractions() {
  useEffect(() => {
    const nav = document.getElementById("nav");
    const onScroll = () => {
      if (!nav) return;
      nav.classList.toggle("scrolled", window.scrollY > 30);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).style.transitionDelay =
              Math.min(i, 6) * 80 + "ms";
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    const dots = document.querySelectorAll<HTMLElement>(".testim-dot");
    const dotHandlers: Array<() => void> = [];
    dots.forEach((d) => {
      const h = () => {
        dots.forEach((dd) => dd.classList.remove("active"));
        d.classList.add("active");
      };
      d.addEventListener("click", h);
      dotHandlers.push(h);
    });

    const heroFrame = document.querySelector<HTMLImageElement>(
      ".hero-visual .frame img",
    );
    const onParallax = () => {
      if (!heroFrame) return;
      const y = Math.min(window.scrollY, 600);
      heroFrame.style.transform = `scale(1.05) translateY(${y * 0.06}px)`;
    };
    if (heroFrame) {
      window.addEventListener("scroll", onParallax, { passive: true });
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onParallax);
      io.disconnect();
      dots.forEach((d, i) => d.removeEventListener("click", dotHandlers[i]));
    };
  }, []);

  return null;
}
