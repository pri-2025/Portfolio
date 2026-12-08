import { useEffect, useState } from "react";

// Structured circuit-inspired paths (orthogonal + 45-degree chamfered traces)
const primaryTraces = [
  {
    id: "trace-top-left",
    d: "M 0 130 H 190 L 240 180 H 430 L 470 140 H 620",
    mobile: true,
  },
  {
    id: "trace-left-branch",
    d: "M 240 180 V 330 L 290 380 H 460",
    mobile: true,
  },
  {
    id: "trace-mid-bus",
    d: "M 140 520 H 340 L 390 470 H 640 L 690 520 H 920",
    mobile: true,
  },
  {
    id: "trace-top-right",
    d: "M 860 90 H 1040 L 1090 140 H 1280 L 1330 190 H 1440",
    mobile: true,
  },
  {
    id: "trace-right-branch",
    d: "M 1090 140 V 290 L 1030 350 H 850",
    mobile: false,
  },
  {
    id: "trace-lower-right",
    d: "M 920 520 L 980 580 H 1190 L 1240 630 H 1440",
    mobile: true,
  },
  {
    id: "trace-lower-left",
    d: "M 0 710 H 210 L 260 660 H 510 L 560 710 H 780",
    mobile: false,
  },
  {
    id: "trace-vertical-link-a",
    d: "M 470 140 V 280 L 510 320 V 470",
    mobile: false,
  },
  {
    id: "trace-vertical-link-b",
    d: "M 1190 580 V 740 L 1140 790 H 940",
    mobile: false,
  },
];

// Selected paths that receive traveling light particles (some traces stay inactive)
const dataFlows = [
  { pathId: "trace-top-left", dur: "11s", begin: "0s", mobile: true },
  { pathId: "trace-top-right", dur: "13s", begin: "2.5s", mobile: true },
  { pathId: "trace-mid-bus", dur: "15s", begin: "4s", mobile: true },
  { pathId: "trace-right-branch", dur: "10s", begin: "1.5s", mobile: false },
  { pathId: "trace-lower-right", dur: "12s", begin: "6s", mobile: true },
];

// Selected paths with gradual traveling illumination
const glowingTraces = [
  { d: "M 0 130 H 190 L 240 180 H 430 L 470 140 H 620", delay: "0s", mobile: true },
  { d: "M 920 520 L 980 580 H 1190 L 1240 630 H 1440", delay: "4.5s", mobile: true },
  { d: "M 1090 140 V 290 L 1030 350 H 850", delay: "8s", mobile: false },
];

// Junction nodes positioned directly on trace vertices
const nodes = [
  { cx: 190, cy: 130, r: 2.5, delay: "0s", dur: "7s", ring: false, mobile: true },
  { cx: 240, cy: 180, r: 3.2, delay: "1.4s", dur: "9s", ring: true, mobile: true },
  { cx: 470, cy: 140, r: 3.0, delay: "3.1s", dur: "8s", ring: true, mobile: true },
  { cx: 620, cy: 140, r: 2.4, delay: "0.8s", dur: "10s", ring: false, mobile: true },
  { cx: 290, cy: 380, r: 2.6, delay: "2.2s", dur: "8.5s", ring: false, mobile: true },
  { cx: 390, cy: 470, r: 3.0, delay: "4.0s", dur: "9.5s", ring: true, mobile: true },
  { cx: 640, cy: 470, r: 2.5, delay: "1.9s", dur: "7.5s", ring: false, mobile: false },
  { cx: 920, cy: 520, r: 3.2, delay: "0.5s", dur: "10.5s", ring: true, mobile: true },
  { cx: 1090, cy: 140, r: 3.2, delay: "2.8s", dur: "8.5s", ring: true, mobile: true },
  { cx: 1280, cy: 140, r: 2.4, delay: "5.2s", dur: "9s", ring: false, mobile: true },
  { cx: 1030, cy: 350, r: 2.6, delay: "3.6s", dur: "7.5s", ring: false, mobile: false },
  { cx: 850, cy: 350, r: 2.4, delay: "1.1s", dur: "11s", ring: false, mobile: false },
  { cx: 1190, cy: 580, r: 3.0, delay: "2.0s", dur: "8.5s", ring: true, mobile: true },
  { cx: 260, cy: 660, r: 2.5, delay: "4.4s", dur: "9.5s", ring: false, mobile: false },
  { cx: 560, cy: 710, r: 2.8, delay: "1.7s", dur: "8s", ring: true, mobile: false },
  { cx: 1140, cy: 790, r: 2.5, delay: "3.3s", dur: "10s", ring: false, mobile: false },
];

// Connected cluster that illuminates together periodically
const clusterNodes = [
  { cx: 430, cy: 180 },
  { cx: 470, cy: 140 },
  { cx: 510, cy: 320 },
  { cx: 510, cy: 470 },
];

export default function TechnicalNetworkBackground() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Faint technical grid underneath */}
      <div className="absolute inset-0 bg-dev-grid opacity-70" />

      {/* Very slow-moving purple ambient glows */}
      <div
        className="network-ambient absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-[#7C3AED]/[0.06] blur-[140px]"
      />
      <div
        className="network-ambient absolute bottom-[-140px] right-[-80px] w-[560px] h-[560px] rounded-full bg-[#8B5CF6]/[0.05] blur-[150px]"
        style={{ animationDelay: "-14s" }}
      />

      {/* Circuit-inspired SVG Network */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
      >
        <defs>
          <radialGradient id="particle-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#8B5CF6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Base interconnected circuit lines */}
        <g fill="none" stroke="#8B5CF6" strokeWidth="1" strokeOpacity="0.13">
          {primaryTraces.map((trace) => (
            <path
              key={trace.id}
              id={trace.id}
              d={trace.d}
              className={trace.mobile ? undefined : "hidden md:block"}
            />
          ))}
        </g>

        {/* Gradual traveling line illumination */}
        <g fill="none" stroke="#C4B5FD" strokeWidth="1.25">
          {glowingTraces.map((trace, idx) => (
            <path
              key={idx}
              d={trace.d}
              className={`network-trace-glow ${trace.mobile ? "" : "hidden md:block"}`}
              style={{ animationDelay: trace.delay }}
            />
          ))}
        </g>

        {/* Occasional illuminated connected cluster */}
        <g className="hidden md:block">
          <path
            d="M 430 180 L 470 140 V 280 L 510 320 V 470"
            fill="none"
            stroke="#C4B5FD"
            strokeWidth="1.2"
            className="network-cluster-node"
          />
          {clusterNodes.map((node, idx) => (
            <circle
              key={idx}
              cx={node.cx}
              cy={node.cy}
              r="3.2"
              fill="#C4B5FD"
              className="network-cluster-node"
            />
          ))}
        </g>

        {/* Junction nodes with staggered pulsing */}
        <g>
          {nodes.map((node, idx) => (
            <g
              key={idx}
              className={node.mobile ? undefined : "hidden md:block"}
            >
              {node.ring && (
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={node.r + 3.5}
                  fill="none"
                  stroke="#7C3AED"
                  strokeWidth="0.9"
                  className="network-node"
                  style={{
                    animationDelay: node.delay,
                    animationDuration: node.dur,
                  }}
                />
              )}
              <circle
                cx={node.cx}
                cy={node.cy}
                r={node.r}
                fill="#C4B5FD"
                className="network-node"
                style={{
                  animationDelay: node.delay,
                  animationDuration: node.dur,
                }}
              />
            </g>
          ))}
        </g>

        {/* Data-flow light particles traveling along selected paths */}
        {!prefersReducedMotion && (
          <g>
            {dataFlows.map((flow, idx) => (
              <g
                key={idx}
                className={flow.mobile ? undefined : "hidden md:block"}
              >
                <circle r="5" fill="url(#particle-glow)" opacity="0.85">
                  <animateMotion
                    dur={flow.dur}
                    begin={flow.begin}
                    repeatCount="indefinite"
                  >
                    <mpath href={`#${flow.pathId}`} />
                  </animateMotion>
                </circle>
                <circle r="1.6" fill="#F4F4F5" opacity="0.9">
                  <animateMotion
                    dur={flow.dur}
                    begin={flow.begin}
                    repeatCount="indefinite"
                  >
                    <mpath href={`#${flow.pathId}`} />
                  </animateMotion>
                </circle>
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
