import { useEffect, useRef } from "react";
import { useReducedMotion } from "../lib/useMediaQuery";

export default function Cursor() {
  const reduced = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("custom-cursor");

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...target };
    let hovering = false;
    let frame = 0;

    const move = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;

      const el = e.target as HTMLElement | null;
      hovering = Boolean(el?.closest("a, button, [data-cursor], input, textarea"));
      ring.dataset.hover = hovering ? "true" : "false";
    };

    const render = () => {
      ringPos.x += (target.x - ringPos.x) * 0.16;
      ringPos.y += (target.y - ringPos.y) * 0.16;
      const scale = hovering ? 1.9 : 1;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      frame = requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", move, { passive: true });
    frame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[140] hidden lg:block" aria-hidden="true">
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-neon shadow-[0_0_10px_2px_rgba(57,255,136,0.8)]"
      />
      <div
        ref={ringRef}
        data-hover="false"
        className="absolute left-0 top-0 h-7 w-7 rounded-full border border-electric/60 transition-[border-color,background] duration-200 data-[hover=true]:border-neon data-[hover=true]:bg-neon/10"
      />
    </div>
  );
}
