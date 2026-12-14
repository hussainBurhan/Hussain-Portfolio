import type { ReactNode } from "react";

/** Colours shared by every illustration. */
export const C = {
  ink: "#1c1c1c",
  coal: "#2b2d33",
  blue: "#5272c4",
  deep: "#34509b",
  pale: "#c9d4f0",
  sun: "#fff34f",
  white: "#ffffff",
  card: "#e8e8e8",
  wall: "#e4e6ec",
  desk: "#f5f5f3",
  grey: "#b9bdc7",
  mid: "#8a8f9b",
  wood: "#d9b38c",
  leaf: "#4d7a55",
  skin: "#d79a73",
  coral: "#f0795b",
};

/** Decorative picture that fills its tile, cropping rather than stretching. */
export function Scene({ w, h, bg = C.wall, children }: { w: number; h: number; bg?: string; children: ReactNode }) {
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className="absolute inset-0 size-full"
    >
      <rect width={w} height={h} fill={bg} />
      {children}
    </svg>
  );
}

/** Each device draws its children in screen coordinates, starting at 0,0. */
interface DeviceProps {
  x: number;
  y: number;
  w: number;
  h: number;
  screen?: string;
  children: ReactNode;
}

export function Monitor({ x, y, w, h, screen = C.coal, children }: DeviceProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${w / 2 - 20} ${h + 8}h40l6 50h-52z`} fill={C.grey} />
      <rect x={w / 2 - 62} y={h + 54} width="124" height="9" rx="4" fill={C.mid} />
      <rect x="-10" y="-10" width={w + 20} height={h + 22} rx="9" fill={C.ink} />
      <rect width={w} height={h} fill={screen} />
      {children}
    </g>
  );
}

export function Laptop({ x, y, w, h, screen = C.white, children }: DeviceProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={w / 2} cy={h + 34} rx={w * 0.66} ry="11" fill={C.ink} opacity="0.13" />
      <rect x="-9" y="-9" width={w + 18} height={h + 20} rx="10" fill={C.ink} />
      <rect width={w} height={h} fill={screen} />
      {children}
      <path d={`M-44 ${h + 11}h${w + 88}v7q0 13-15 13H-29q-15 0-15-13z`} fill={C.grey} />
      <rect x={w / 2 - 34} y={h + 11} width="68" height="7" rx="3" fill={C.mid} />
    </g>
  );
}

export function Phone({ x, y, w, h, screen = C.white, tilt = 0, children }: DeviceProps & { tilt?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt} ${w / 2} ${h / 2})`}>
      <rect x="4" y="8" width={w + 14} height={h + 14} rx="30" fill={C.ink} opacity="0.18" />
      <rect x="-9" y="-9" width={w + 18} height={h + 18} rx="28" fill={C.ink} />
      <rect width={w} height={h} rx="20" fill={screen} />
      {children}
      <rect x={w / 2 - 24} y="8" width="48" height="13" rx="6.5" fill={C.ink} />
    </g>
  );
}

export function Plant({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g fill={C.leaf}>
        <path d="M0 0C-8-40-44-52-58-88-22-86 2-50 0 0z" />
        <path d="M0 0C-2-50 4-84-4-124 30-92 22-40 0 0z" opacity="0.8" />
        <path d="M0 0C10-36 34-60 62-74 56-36 30-10 0 0z" />
      </g>
      <path d="M-28-4h56l-7 52h-42z" fill={C.white} />
      <path d="M-28-4h56l-2 11h-52z" fill={C.grey} opacity="0.6" />
    </g>
  );
}

export function Cup({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M44 14h12a13 13 0 0 1 0 28H42" fill="none" stroke={C.sun} strokeWidth="8" />
      <path d="M0 0h48l-5 56H5z" fill={C.sun} />
      <path d="M0 0h48l-1 9H1z" fill={C.ink} opacity="0.75" />
    </g>
  );
}

/** Stand-in for lines of text. Widths are in scene units. */
export function Lines({
  x,
  y,
  widths,
  gap = 16,
  t = 6,
  fill = C.grey,
}: {
  x: number;
  y: number;
  widths: number[];
  gap?: number;
  t?: number;
  fill?: string;
}) {
  return (
    <g fill={fill}>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={t} rx={t / 2} />
      ))}
    </g>
  );
}

/** Syntax-coloured code block: each row is a list of [indent, width, colour]. */
export function Code({ x, y, rows, gap = 17 }: { x: number; y: number; rows: [number, number, string][][]; gap?: number }) {
  return (
    <g>
      {rows.map((row, i) =>
        row.map(([dx, w, fill], j) => (
          <rect key={`${i}-${j}`} x={x + dx} y={y + i * gap} width={w} height="6" rx="3" fill={fill} />
        )),
      )}
    </g>
  );
}

/** Dots joined by lines. */
export function Graph({
  nodes,
  edges,
  stroke,
  width = 3,
}: {
  nodes: [number, number, number, string][];
  edges: [number, number][];
  stroke: string;
  width?: number;
}) {
  return (
    <g>
      {edges.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke={stroke}
          strokeWidth={width}
        />
      ))}
      {nodes.map(([cx, cy, r, fill], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={fill} />
      ))}
    </g>
  );
}
