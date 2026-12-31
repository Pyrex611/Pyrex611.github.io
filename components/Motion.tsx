"use client";

import { useEffect } from "react";

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function runCounter(el: HTMLElement) {
  const target = Number(el.dataset.count ?? "0");
  const suffix = el.dataset.suffix ?? "";
  if (!Number.isFinite(target)) return;
  const start = performance.now();
  const duration = 1400;
  const tick = (now: number) => {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = `${Math.round(easeOut(progress) * target)}${suffix}`;
    if (progress < 1) requestAnimationFrame(tick);
  };
  el.textContent = `0${suffix}`;
  requestAnimationFrame(tick);
}

export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (reduce || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.add("is-in");
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(runCounter);
          observer.unobserve(el);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
    );
    revealEls.forEach((el) => observer.observe(el));

    let frame = 0;
    let card: HTMLElement | null = null;
    const onMove = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest?.<HTMLElement>(".spot");
      if (!target) return;
      card = target;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
      });
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      observer.disconnect();
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
