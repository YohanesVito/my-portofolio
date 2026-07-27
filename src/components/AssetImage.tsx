"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  /** Real asset path, e.g. "/profile.jpg". Falls back to `fallback` if missing. */
  src: string;
  /** Data-URI (or path) shown when `src` fails to load. */
  fallback: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function AssetImage({
  src,
  fallback,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
}: Props) {
  const [failed, setFailed] = useState(false);
  const active = failed ? fallback : src;

  return (
    <Image
      src={active}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={active.startsWith("data:")}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
