// Animated cyber-tunnel background: vertical light rails, a glowing
// perspective floor grid, drifting light streaks and pulsing nodes.

const streaks = [
  { left: 4, delay: -1.5, duration: 9, height: 90, opacity: 0.45 },
  { left: 9, delay: -6.2, duration: 12, height: 140, opacity: 0.7 },
  { left: 14, delay: -3.4, duration: 10, height: 70, opacity: 0.4 },
  { left: 19, delay: -8.1, duration: 14, height: 180, opacity: 0.75 },
  { left: 24, delay: -0.8, duration: 8.5, height: 60, opacity: 0.35 },
  { left: 29, delay: -5.5, duration: 11, height: 120, opacity: 0.6 },
  { left: 34, delay: -2.2, duration: 9.5, height: 80, opacity: 0.45 },
  { left: 39, delay: -7.4, duration: 13, height: 160, opacity: 0.7 },
  { left: 44, delay: -4.1, duration: 10.5, height: 100, opacity: 0.5 },
  { left: 48, delay: -9.2, duration: 15, height: 210, opacity: 0.8 },
  { left: 52, delay: -1.1, duration: 8, height: 70, opacity: 0.4 },
  { left: 56, delay: -6.8, duration: 12.5, height: 150, opacity: 0.65 },
  { left: 61, delay: -3.7, duration: 9.8, height: 90, opacity: 0.45 },
  { left: 66, delay: -8.6, duration: 14, height: 170, opacity: 0.7 },
  { left: 71, delay: -2.6, duration: 10, height: 75, opacity: 0.4 },
  { left: 76, delay: -5.9, duration: 11.5, height: 130, opacity: 0.6 },
  { left: 81, delay: -1.9, duration: 9, height: 85, opacity: 0.45 },
  { left: 86, delay: -7.8, duration: 13.5, height: 190, opacity: 0.75 },
  { left: 91, delay: -4.6, duration: 10.5, height: 110, opacity: 0.55 },
  { left: 96, delay: -9.6, duration: 15, height: 200, opacity: 0.7 },
];

const nodes = [
  { left: 12, top: 18, delay: 0 },
  { left: 27, top: 34, delay: 1.3 },
  { left: 38, top: 12, delay: 2.6 },
  { left: 47, top: 44, delay: 0.7 },
  { left: 53, top: 22, delay: 3.4 },
  { left: 64, top: 38, delay: 1.9 },
  { left: 73, top: 15, delay: 4.2 },
  { left: 84, top: 30, delay: 2.2 },
  { left: 91, top: 47, delay: 5.1 },
];

export default function TechnicalNetworkBackground() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#030B1C]"
      aria-hidden="true"
    >
      {/* Deep blue sky with central glow */}
      <div className="absolute inset-0 cyber-sky" />

      {/* Central vertical light shaft */}
      <div className="cyber-shaft absolute left-1/2 top-0 h-[72%] w-[38%] -translate-x-1/2" />

      {/* Vertical circuit rails */}
      <div className="cyber-rails absolute inset-0 opacity-80" />

      {/* Falling light streaks */}
      <div className="absolute inset-0">
        {streaks.map((streak) => (
          <span
            key={`${streak.left}-${streak.duration}`}
            className="cyber-streak"
            style={{
              left: `${streak.left}%`,
              height: `${streak.height}px`,
              opacity: streak.opacity,
              animationDelay: `${streak.delay}s`,
              animationDuration: `${streak.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Pulsing circuit nodes */}
      <div className="absolute inset-0">
        {nodes.map((node) => (
          <span
            key={`${node.left}-${node.top}`}
            className="cyber-node"
            style={{
              left: `${node.left}%`,
              top: `${node.top}%`,
              animationDelay: `${node.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Glowing horizon line */}
      <div className="cyber-horizon absolute inset-x-0 bottom-[44%] h-40" />

      {/* Perspective floor grid */}
      <div className="cyber-floor absolute inset-x-0 bottom-0 h-[52%] overflow-hidden">
        <div className="cyber-floor-grid" />
      </div>

      {/* Dark vignette keeps the text readable */}
      <div className="absolute inset-0 cyber-vignette" />
    </div>
  );
}
