"use client";

import { useEffect } from "react";

export function CopyGuard() {
  useEffect(() => {
    const portfolio = document.getElementById("top");
    if (!portfolio) return;

    function preventCopy(event: Event) {
      event.preventDefault();
    }
    function guardImage(event: MouseEvent) {
      if (event.target instanceof HTMLImageElement) event.preventDefault();
    }

    // An empty selection can send the copy event directly to the document.
    document.addEventListener("copy", preventCopy);
    portfolio.addEventListener("dragstart", preventCopy);
    portfolio.addEventListener("contextmenu", guardImage);
    return () => {
      document.removeEventListener("copy", preventCopy);
      portfolio.removeEventListener("dragstart", preventCopy);
      portfolio.removeEventListener("contextmenu", guardImage);
    };
  }, []);

  return null;
}
