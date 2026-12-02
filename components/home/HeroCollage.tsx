"use client";

import Link from "next/link";
import Image from "next/image";

export type CollageShot = { slug: string; name: string; src: string };

/** Single featured shot for the homepage hero. Kept for callers that still pass arrays. */
export default function HeroCollage({ shots }: { shots: CollageShot[] }) {
  const shot = shots[0];
  if (!shot) return null;

  return (
    <Link href={`/archive/${shot.slug}`} prefetch={false} className="group block">
      <span className="shot block aspect-[16/10] transition-colors duration-150 group-hover:border-orange">
        <Image
          src={shot.src}
          alt={`Screenshot of the ${shot.name} homepage`}
          fill
          unoptimized
          priority
          sizes="(max-width: 1024px) 90vw, 40vw"
          className="object-cover object-top"
        />
      </span>
      <span className="mt-space-3 block text-[15px] font-medium text-soft">{shot.name}</span>
    </Link>
  );
}
