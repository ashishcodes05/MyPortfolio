"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import swiftstash from "../../public/swiftstash.jpg";
import movtick from "../../public/movtick.webp";
import vistoria from "../../public/blog.webp";
import { Icon } from "./icon";

const shots = {
  storage: { src: swiftstash, label: "SwiftStash", alt: "SwiftStash cloud storage homepage" },
  tickets: { src: movtick, label: "movtick.vercel.app", alt: "MovTick movie booking homepage" },
  blog: { src: vistoria, label: "vistoria-blogging-platform.vercel.app", alt: "Vistoria blog homepage with category filters" },
};

// Use the same fingerprinted URL in both views so zoom reuses the card download.
function ShotImage({ src, alt, enlarged = false }: {
  src: typeof swiftstash;
  alt: string;
  enlarged?: boolean;
}) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  return (
    <span className="shot-frame" aria-busy={status === "loading"}>
      <Image src={src} alt={alt} unoptimized placeholder="blur" loading="eager"
        fetchPriority={enlarged ? "high" : "low"}
        onLoad={() => setStatus("ready")} onError={() => setStatus("error")}/>
      {status !== "ready" && (
        <span className="shot-status" role="status">
          {status === "loading" ? "Loading preview…" : "Preview unavailable"}
        </span>
      )}
    </span>
  );
}

export function Screenshot({ kind }: { kind: keyof typeof shots }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const { label, ...image } = shots[kind];
  return <div className={`preview preview-${kind}`}>
    <button type="button" className="browser-shot" aria-label={`Enlarge ${image.alt}`}
      onClick={() => { setOpened(true); dialog.current?.showModal(); }}>
      <span className="browser-bar" aria-hidden="true"><i/><i/><i/><span>{label}</span></span>
      <ShotImage {...image}/>
      <span className="expand-shot" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none"><path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/></svg></span>
    </button>
    <dialog ref={dialog} aria-label={image.alt} className="shot-dialog" onClick={event => {
      if (event.target === event.currentTarget) event.currentTarget.close();
    }}>
      <div><span>{label}</span><button aria-label="Close screenshot" onClick={() => dialog.current?.close()}><Icon name="close" size={22}/></button></div>
      {opened && <ShotImage {...image} enlarged/>}
    </dialog>
  </div>;
}
