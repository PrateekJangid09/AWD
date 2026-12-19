"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

/** Copies the current page URL and briefly confirms. */
export default function ShareButton({
  className = "btn btn-ghost",
}: {
  className?: string;
}) {
  const [shared, setShared] = useState(false);

  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      window.setTimeout(() => setShared(false), 1400);
    } catch {
      /* clipboard blocked */
    }
  }

  return (
    <button type="button" className={className} onClick={share}>
      {shared ? (
        <>
          <Check size={16} aria-hidden /> Link copied
        </>
      ) : (
        <>
          <Share2 size={16} aria-hidden /> Share
        </>
      )}
    </button>
  );
}
