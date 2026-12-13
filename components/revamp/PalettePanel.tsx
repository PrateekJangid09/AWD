"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import Reveal from "@/components/Reveal";

export type Swatch = { hex: string; role?: string };

function textOn(hex: string) {
  const raw = hex.replace("#", "").trim();
  if (raw.length < 6) return "#111318";
  const n = parseInt(raw.slice(0, 6), 16);
  if (Number.isNaN(n)) return "#111318";
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? "#111318" : "#FFFFFF";
}

function normalize(hex: string) {
  return hex.startsWith("#") ? hex.toUpperCase() : `#${hex.toUpperCase()}`;
}

function Swatches({ palette }: { palette: Swatch[] }) {
  const [copied, setCopied] = useState<string | null>(null);

  async function copy(hex: string) {
    const value = normalize(hex);
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      window.setTimeout(() => setCopied(null), 1400);
    } catch {
      /* clipboard blocked */
    }
  }

  return (
    <div className="swatches">
      {palette.map((p, i) => {
        const hex = normalize(p.hex);
        const shown = copied === hex;
        return (
          <button
            key={`${hex}-${i}`}
            type="button"
            className="sw"
            style={{ background: hex, color: textOn(hex) }}
            onClick={() => copy(hex)}
            aria-label={p.role ? `Copy ${hex} (${p.role})` : `Copy ${hex}`}
          >
            <span>
              {shown ? (
                <>
                  <Check size={13} aria-hidden /> Copied
                </>
              ) : (
                hex
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Color palette panel for archive detail pages. */
export default function PalettePanel({
  palette,
  delay = 60,
}: {
  palette: Swatch[];
  delay?: number;
}) {
  if (palette.length === 0) return null;

  return (
    <Reveal className="panel" delay={delay}>
      <h2>Color palette</h2>
      <p className="panel-note">Pulled from the top of the homepage. Click a color to copy it.</p>
      <Swatches palette={palette} />
    </Reveal>
  );
}

/** Full-width control that copies every palette hex. */
export function CopyAllColors({
  palette,
  delay = 180,
}: {
  palette: Swatch[];
  delay?: number;
}) {
  if (palette.length === 0) return null;

  async function copyAll() {
    const value = palette.map((p) => normalize(p.hex)).join(", ");
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      /* clipboard blocked */
    }
  }

  return (
    <Reveal className="panel copy-row" delay={delay}>
      <button type="button" className="btn btn-out" onClick={copyAll}>
        <Copy size={15} aria-hidden /> Copy all colors
      </button>
    </Reveal>
  );
}
