"use client";

import { useEffect, useState } from "react";

/**
 * Reads the site-wide total from GoatCounter's public counter endpoint and
 * shows it as a small retro counter. Fails silently if the service is
 * unreachable so it never blocks or clutters the footer.
 */
export function VisitorCounter() {
  const [count, setCount] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://yohanesvito.goatcounter.com/counter/TOTAL.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.count) setCount(String(data.count));
      })
      .catch(() => {
        /* offline / blocked — just don't render */
      });
  }, []);

  if (!count) return null;

  return (
    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-vintage-cream/60">
      <span className="flex gap-1">
        {count.split("").map((ch, i) =>
          ch === "," ? (
            <span key={i} className="text-vintage-cream/40">
              ,
            </span>
          ) : (
            <span
              key={i}
              className="rounded border border-vintage-gray bg-vintage-dark px-1.5 py-0.5 text-vintage-tan"
            >
              {ch}
            </span>
          )
        )}
      </span>
      visitors
    </div>
  );
}
