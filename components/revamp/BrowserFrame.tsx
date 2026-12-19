"use client";

import NestedScroll from "@/components/revamp/NestedScroll";

/** Browser chrome around a scrollable full-page screenshot. */
export default function BrowserFrame({
  domain,
  src,
  alt,
}: {
  domain: string;
  src: string | null;
  alt: string;
}) {
  return (
    <div className="browser">
      <div className="browser-bar">
        <span className="dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="url">{domain}</span>
      </div>
      <NestedScroll className="browser-shot">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} />
        ) : (
          <div className="browser-empty">No screenshot has been captured for this record yet.</div>
        )}
      </NestedScroll>
    </div>
  );
}
