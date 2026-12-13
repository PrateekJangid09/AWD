import { ArrowUpRight } from "lucide-react";

/** Circle arrow: on hover the arrow slides out top-right and a new one slides in. */
export default function GoArrow({ size = 16 }: { size?: number }) {
  return (
    <span className="go" aria-hidden>
      <ArrowUpRight size={size} strokeWidth={2.2} />
      <ArrowUpRight size={size} strokeWidth={2.2} />
    </span>
  );
}
