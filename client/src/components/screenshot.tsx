"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Icon } from "./icon";

const shots = {
  storage: { src: "/swiftstash.jpg", width: 1910, height: 1074, label: "SwiftStash", alt: "SwiftStash cloud storage homepage" },
  tickets: { src: "/movtick.webp", width: 1440, height: 900, label: "movtick.vercel.app", alt: "MovTick movie booking homepage" },
  blog: { src: "/blog.webp", width: 1440, height: 680, label: "vistoria-blogging-platform.vercel.app", alt: "Vistoria blog homepage with category filters" },
};

export function Screenshot({ kind }: { kind: keyof typeof shots }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);
  const { label, ...image } = shots[kind];
  return <div className={`preview preview-${kind}`}>
    <button type="button" className="browser-shot" aria-label={`Enlarge ${image.alt}`}
      onClick={() => { setLoaded(true); dialog.current?.showModal(); }}>
      <span className="browser-bar" aria-hidden="true"><i/><i/><i/><span>{label}</span></span>
      <Image {...image} alt={image.alt} sizes="(max-width: 760px) 92vw, 650px"/>
      <span className="expand-shot" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none"><path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/></svg></span>
    </button>
    <dialog ref={dialog} aria-label={image.alt} className="shot-dialog" onClick={event => {
      if (event.target === event.currentTarget) event.currentTarget.close();
    }}>
      <div><span>{label}</span><button aria-label="Close screenshot" onClick={() => dialog.current?.close()}><Icon name="close" size={22}/></button></div>
      {loaded && <Image {...image} alt={image.alt} unoptimized loading="eager"/>}
    </dialog>
  </div>;
}
