"use client";

import { useEffect, useRef } from "react";

export function BackToTop() {
  const link = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const hero = document.querySelector(".intro");
    const footer = document.querySelector(".site-footer");
    if (!hero || !footer) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === hero) {
          link.current?.classList.toggle("is-visible", !entry.isIntersecting && entry.boundingClientRect.bottom <= 92);
        } else {
          link.current?.classList.toggle("above-footer", entry.isIntersecting);
        }
      }
    }, { rootMargin: "-92px 0px 0px" });
    observer.observe(hero);
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <a ref={link} className="back-to-top" href="#top" aria-label="Back to top" title="Back to top">
      <svg viewBox="0 0 52 52" fill="none" aria-hidden="true">
        <circle cx="26" cy="26" r="24" stroke="#275567" strokeWidth="2"/>
        <circle className="reading-ring" cx="26" cy="26" r="24" pathLength="100"
          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" transform="rotate(-90 26 26)"/>
        <path className="up-arrow" d="M26 36V16m-8 8 8-8 8 8"
          stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </a>
  );
}
