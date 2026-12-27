"use client";

import { useEffect } from "react";

export function Motion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const loops = document.querySelectorAll(".intro, .preview-queue");
    const visibility = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle("offscreen", !entry.isIntersecting);
      }
    });
    loops.forEach(element => visibility.observe(element));

    // Enter once, independently of scroll speed. Content stays visible without JS.
    const entrances = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entrances.unobserve(entry.target);
        if (preference.matches || entry.boundingClientRect.top < innerHeight * 0.65) continue;
        entry.target.animate(
          [{ opacity: 0.55, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
          { duration: 420, easing: "cubic-bezier(.22,.68,.28,1)" },
        );
      }
    });
    document.querySelectorAll(".project-row, .section-heading, .about-copy, .skill-group, .profile-card, .highlights")
      .forEach(element => entrances.observe(element));
    return () => {
      entrances.disconnect();
      visibility.disconnect();
      loops.forEach(element => element.classList.remove("offscreen"));
    };
  }, []);
  return null;
}
