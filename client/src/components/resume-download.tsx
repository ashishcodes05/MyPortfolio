"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { person } from "@/data/portfolio";
import { Icon } from "./icon";

type Status = "idle" | "loading" | "ready" | "error";
const DownloadContext = createContext<{ status: Status; download: () => void } | null>(null);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>("idle");
  const locked = useRef(false);

  async function download() {
    // Lock synchronously, even before React disables both buttons.
    if (locked.current) return;
    locked.current = true;
    setStatus("loading");
    try {
      const response = await fetch(person.resume, { signal: AbortSignal.timeout(60000) });
      if (!response.ok) throw new Error("Résumé request failed");
      const pdf = await response.blob();
      if (await pdf.slice(0, 5).text() !== "%PDF-") throw new Error("Invalid PDF");

      const url = URL.createObjectURL(pdf);
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      const link = document.createElement("a");
      link.href = url;
      link.download = person.resume.split("/").pop() || "Resume.pdf";
      link.click();

      setStatus("ready");
      // Also catch double clicks when the PDF is already cached.
      window.setTimeout(() => {
        locked.current = false;
        setStatus("idle");
      }, 2000);
    } catch {
      locked.current = false;
      setStatus("error");
    }
  }

  return <DownloadContext.Provider value={{ status, download }}>{children}</DownloadContext.Provider>;
}

export function ResumeButton() {
  const context = useContext(DownloadContext);
  if (!context) throw new Error("ResumeButton requires ResumeProvider");
  const { status, download } = context;
  const loading = status === "loading";
  const label = { idle: "Résumé", loading: "Downloading…", ready: "PDF ready", error: "Retry" }[status];

  return (
    <button type="button" className="button secondary resume-button" onClick={download}
      disabled={loading || status === "ready"} aria-busy={loading}
      aria-label={status === "error" ? "Retry résumé download" : undefined}>
      <span className="resume-label" aria-live="polite" aria-atomic="true">
        {label}
        {loading ? <i aria-hidden="true"/> : <Icon name={status === "ready" ? "check" : "download"}/>}
      </span>
    </button>
  );
}
