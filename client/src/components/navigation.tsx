"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./icon";
const links = [{ href: "#work", label: "Projects" }, { href: "#about", label: "About" }, { href: "#skills", label: "Skills" }, { href: "#profiles", label: "Profiles" }];
export function Navigation() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    const desktop = matchMedia("(min-width: 761px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return <header className="site-header" ref={header}>
    <div className="shell nav-inner">
      <a className="brand" href="#top" onClick={() => setOpen(false)} aria-label="Ashish Kumar Sahu, home"><svg viewBox="0 0 54 38" width="48" height="36" aria-hidden="true"><path d="M2 33 17 5h6l14 28h-8L20 14 10 33ZM25 5h8v10L44 5h9L38 19l15 14h-10L32 22Z" fill="currentColor"/></svg></a>
      <button ref={toggle} className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} size={22}/></button>
      <nav id="main-nav" className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
      </nav>
      <a className="nav-resume" href="#contact" onClick={() => setOpen(false)}>Let’s talk <Icon name="arrow" size={16}/></a>
    </div>
  </header>;
}
