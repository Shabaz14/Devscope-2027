// Decorative star map. Fixed coordinates (no randomness) so the server and
// browser always draw exactly the same picture.

type Star = { x: number; y: number; r: number; sparkle?: boolean };
type Group = { stars: Star[]; links: [number, number][] };

const GROUPS: Group[] = [
  {
    // Large constellation, drawn toward the top right.
    stars: [
      { x: 330, y: 70, r: 2.4 },
      { x: 410, y: 128, r: 1.6 },
      { x: 500, y: 96, r: 3, sparkle: true },
      { x: 580, y: 170, r: 1.8 },
      { x: 520, y: 246, r: 2.2 },
      { x: 432, y: 212, r: 1.6 },
      { x: 352, y: 290, r: 2.6, sparkle: true },
      { x: 468, y: 338, r: 1.5 },
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 1],
      [5, 6],
      [4, 7],
    ],
  },
  {
    // Small constellation, lower left.
    stars: [
      { x: 60, y: 330, r: 1.8 },
      { x: 118, y: 372, r: 2.2 },
      { x: 190, y: 350, r: 1.5, sparkle: true },
      { x: 236, y: 410, r: 2 },
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
];

// Tiny background dots.
const DUST: [number, number][] = [
  [40, 60],
  [150, 40],
  [250, 120],
  [210, 210],
  [90, 180],
  [290, 200],
  [610, 40],
  [600, 300],
  [560, 400],
  [300, 380],
  [20, 250],
  [170, 290],
  [380, 20],
  [620, 230],
];

export default function Constellation({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 460"
      aria-hidden="true"
      focusable="false"
      fill="none"
      className={`pointer-events-none select-none text-ink ${className}`}
    >
      {/* Lines joining the stars */}
      <g stroke="currentColor" strokeWidth={0.7} opacity={0.35}>
        {GROUPS.flatMap((group, gi) =>
          group.links.map(([a, b]) => (
            <line
              key={`line-${gi}-${a}-${b}`}
              x1={group.stars[a].x}
              y1={group.stars[a].y}
              x2={group.stars[b].x}
              y2={group.stars[b].y}
            />
          )),
        )}
      </g>

      {/* The stars themselves */}
      <g fill="currentColor">
        {GROUPS.flatMap((group, gi) =>
          group.stars.map((s, si) => (
            <circle
              key={`star-${gi}-${si}`}
              cx={s.x}
              cy={s.y}
              r={s.r}
              opacity={s.sparkle ? undefined : 0.75}
              className={s.sparkle ? "star-twinkle" : undefined}
            />
          )),
        )}
        {DUST.map(([x, y], i) => (
          <circle key={`dust-${i}`} cx={x} cy={y} r={0.9} opacity={0.35} />
        ))}
      </g>

      {/* Little cross-shaped glints on the brighter stars */}
      <g stroke="currentColor" strokeWidth={0.7}>
        {GROUPS.flatMap((group, gi) =>
          group.stars.map((s, si) =>
            s.sparkle ? (
              <g key={`glint-${gi}-${si}`} className="star-twinkle">
                <line x1={s.x - s.r * 3.5} y1={s.y} x2={s.x + s.r * 3.5} y2={s.y} />
                <line x1={s.x} y1={s.y - s.r * 3.5} x2={s.x} y2={s.y + s.r * 3.5} />
              </g>
            ) : null,
          ),
        )}
      </g>
    </svg>
  );
}
