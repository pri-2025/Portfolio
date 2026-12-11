import { Suspense, lazy, useRef } from "react";
import { useInView } from "framer-motion";
import { useMediaQuery, useReducedMotion } from "../lib/useMediaQuery";

const GeoCanvas = lazy(() => import("./GeoCanvas"));

type Props = {
  shape?: "icosa" | "torus" | "octa";
  color?: string;
  className?: string;
  caption?: string;
};

export default function GeoObject({ shape = "icosa", color = "#39ff88", className = "", caption }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "160px" });
  const reduced = useReducedMotion();
  const isTablet = useMediaQuery("(min-width: 768px)");
  const live = inView && isTablet && !reduced;

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(57,255,136,0.10),transparent_65%)]" />

      <div className="relative h-[180px] w-full sm:h-[210px]">
        {live ? (
          <Suspense fallback={null}>
            <GeoCanvas shape={shape} color={color} />
          </Suspense>
        ) : (
          <div className="flex h-full items-center justify-center" aria-hidden="true">
            <div className="h-24 w-24 rotate-45 rounded border border-neon/30 shadow-[0_0_40px_-8px_rgba(57,255,136,0.5)]" />
          </div>
        )}
      </div>

      {caption && (
        <p className="relative px-4 pb-3 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
          {caption}
        </p>
      )}
    </div>
  );
}
