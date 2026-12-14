import type { ReactNode } from "react";
import { C, Code, Cup, Graph, Laptop, Lines, Monitor, Phone, Plant, Scene } from "./devices";

const CODE: [number, number, string][][] = [
  [[0, 34, C.coral], [42, 62, C.pale]],
  [[0, 50, C.coral], [58, 40, C.sun], [106, 26, C.pale]],
  [],
  [[0, 28, C.coral], [36, 74, C.sun]],
  [[16, 46, C.pale], [70, 54, C.mid]],
  [[16, 80, C.mid]],
  [[32, 40, C.coral], [80, 58, C.pale]],
  [[32, 66, C.pale], [106, 24, C.sun]],
  [[16, 38, C.coral], [62, 44, C.pale]],
  [],
  [[0, 28, C.coral], [36, 58, C.sun]],
  [[16, 92, C.mid]],
  [[16, 50, C.pale], [74, 40, C.coral]],
];

/* ---------- Skills ---------- */

/** A neural network on a laptop. */
export function NeuralArt() {
  const layers: [number, number[]][] = [[46, [44, 88, 132]], [116, [26, 66, 106, 150]], [186, [26, 66, 106, 150]], [254, [66, 110]]];
  const nodes = layers.flatMap(([x, ys], l) =>
    ys.map((y, i): [number, number, number, string] => [x, y, 9, l === 3 || (l + i) % 3 === 0 ? C.sun : C.white]),
  );
  const edges: [number, number][] = [];
  let start = 0;
  for (let l = 0; l < layers.length - 1; l++) {
    const next = start + layers[l][1].length;
    for (let a = start; a < next; a++) for (let b = 0; b < layers[l + 1][1].length; b++) edges.push([a, next + b]);
    start = next;
  }
  return (
    <Scene w={420} h={338}>
      <rect y="238" width="420" height="100" fill={C.desk} />
      <Laptop x={60} y={62} w={300} h={178} screen={C.deep}>
        <Graph nodes={nodes} edges={edges} stroke="#8fa4dc" width={1.5} />
      </Laptop>
    </Scene>
  );
}

/** A large phone running an app: front end on top, API calls beneath. */
export function AppArt() {
  return (
    <Scene w={420} h={580} bg="#d5d8df">
      <rect x="250" width="170" height="300" fill={C.coal} />
      <rect x="266" width="154" height="284" fill="#3a3d46" />
      <Code x={290} y={30} rows={CODE} gap={19} />
      <path d="M0 330h420v250H0z" fill={C.desk} />
      <g fill={C.white}>
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3, 4].map((k) => <rect key={`${r}${k}`} x={-14 + k * 44 + r * 6} y={392 + r * 42} width="38" height="35" rx="6" stroke={C.grey} />),
        )}
      </g>
      <Phone x={120} y={82} w={206} h={420} tilt={9}>
        <Lines x={20} y={42} widths={[92]} t={13} fill={C.ink} />
        <Lines x={20} y={66} widths={[60]} t={7} />
        <rect x="16" y="90" width="174" height="104" rx="12" fill={C.blue} />
        <path d="M30 170l28-24 26 12 30-38 26 16 36-34" fill="none" stroke={C.sun} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="16" y="206" width="82" height="82" rx="12" fill={C.sun} />
        <circle cx="57" cy="247" r="22" fill="none" stroke={C.ink} strokeWidth="8" strokeDasharray="96 60" />
        <rect x="108" y="206" width="82" height="82" rx="12" fill={C.card} />
        <g fill={C.blue}>
          <rect x="122" y="250" width="10" height="24" />
          <rect x="138" y="236" width="10" height="38" />
          <rect x="154" y="226" width="10" height="48" fill={C.ink} />
          <rect x="170" y="242" width="10" height="32" />
        </g>
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(16 ${302 + i * 44})`}>
            <rect width="34" height="34" rx="9" fill={i ? C.pale : C.ink} />
            <Lines x={46} y={7} widths={[90 - i * 18, 58 + i * 12]} gap={14} />
          </g>
        ))}
        <rect x="16" y="392" width="174" height="16" rx="8" fill={C.ink} />
      </Phone>
    </Scene>
  );
}

/** Pipelines on a big monitor, with a tablet, plant and cup on the desk. */
export function CloudArt() {
  return (
    <Scene w={420} h={460}>
      <rect y="312" width="420" height="148" fill={C.desk} />
      <Plant x={372} y={278} s={0.95} />
      <Monitor x={34} y={40} w={276} h={196}>
        <rect width="150" height="196" fill={C.ink} />
        <Code x={14} y={18} rows={CODE} gap={13} />
        <g transform="translate(150 0)">
          <rect width="126" height="196" fill={C.white} />
          <path d="M34 60a17 17 0 0 1 4-33 23 23 0 0 1 44 3 15 15 0 0 1 4 30z" fill={C.blue} />
          <path d="M42 70v28M62 70v52M84 70v28" stroke={C.ink} strokeWidth="3" strokeDasharray="5 4" />
          {[22, 64].map((x) => (
            <g key={x}>
              <path d={`M${x} 108v24a20 7 0 0 0 40 0v-24z`} fill={C.pale} />
              <ellipse cx={x + 20} cy="108" rx="20" ry="7" fill={C.deep} />
            </g>
          ))}
          <Lines x={22} y={156} widths={[82, 56]} gap={13} />
        </g>
      </Monitor>
      <Cup x={40} y={336} />
      <g transform="translate(176 300) rotate(-7)">
        <rect x="5" y="8" width="206" height="132" rx="12" fill={C.ink} opacity="0.15" />
        <rect width="206" height="132" rx="12" fill={C.ink} />
        <rect x="9" y="9" width="188" height="114" rx="5" fill={C.sun} />
        <Graph
          nodes={[[40, 66, 13, C.ink], [98, 36, 13, C.white], [98, 94, 13, C.white], [160, 66, 13, C.blue]]}
          edges={[[0, 1], [0, 2], [1, 3], [2, 3]]}
          stroke={C.ink}
          width={4}
        />
      </g>
    </Scene>
  );
}

/* ---------- Featured projects ---------- */

/** Fiserv: source files retrieved into one generated scope document. */
function EstimationArt() {
  return (
    <Scene w={480} h={480} bg="#d9dde7">
      <rect y="356" width="480" height="124" fill={C.wood} />
      <rect y="356" width="480" height="8" fill="#c79f76" />
      <Laptop x={64} y={90} w={352} h={256} screen={C.ink}>
        <rect width="118" height="256" fill={C.coal} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(16 ${22 + i * 56})`}>
            <path d="M0 0h24l10 10v32H0z" fill={[C.blue, C.sun, C.pale, C.coral][i]} />
            <Lines x={44} y={12} widths={[42, 28]} gap={13} t={5} fill={C.mid} />
          </g>
        ))}
        {[43, 99, 155, 211].map((y) => (
          <path key={y} d={`M118 ${y}C146 ${y} 136 128 166 128`} fill="none" stroke={C.mid} strokeWidth="2.5" strokeDasharray="5 5" />
        ))}
        <rect x="166" y="20" width="164" height="216" fill={C.white} />
        <Lines x={182} y={38} widths={[96]} t={11} fill={C.ink} />
        <Lines x={182} y={64} widths={[132, 118, 126]} gap={13} t={5} />
        <rect x="182" y="110" width="132" height="62" fill={C.pale} />
        <g fill={C.blue}>
          <rect x="194" y="136" width="18" height="26" />
          <rect x="220" y="124" width="18" height="38" />
          <rect x="246" y="130" width="18" height="32" />
          <rect x="272" y="118" width="18" height="44" fill={C.ink} />
        </g>
        <Lines x={182} y={184} widths={[124, 132, 70]} gap={13} t={5} />
      </Laptop>
      <Phone x={250} y={398} w={84} h={168} screen={C.blue} tilt={-64}>
        <Lines x={14} y={36} widths={[52, 38]} gap={14} fill={C.white} />
      </Phone>
    </Scene>
  );
}

/** AI Health Writer: cited answers, then the Devil's Advocate reply. */
function HealthWriterArt() {
  return (
    <Scene w={440} h={462} bg="#cfd5e4">
      <rect x="0" y="0" width="210" height="300" fill={C.white} />
      <Lines x={26} y={34} widths={[150, 130, 142, 96, 0, 148, 136, 110, 0, 146, 122, 138]} gap={21} />
      <rect x="20" y="132" width="164" height="40" fill={C.sun} opacity="0.7" />
      <path d="M0 340h440v122H0z" fill={C.coal} />
      <Plant x={380} y={290} s={1.25} />
      <Phone x={126} y={36} w={196} h={392} screen="#f3f4f7" tilt={6}>
        <rect y="30" width="196" height="38" fill={C.white} />
        <circle cx="28" cy="49" r="11" fill={C.blue} />
        <Lines x={48} y={45} widths={[70]} t={8} fill={C.ink} />
        <rect x="60" y="82" width="122" height="46" rx="12" fill={C.blue} />
        <Lines x={74} y={96} widths={[94, 60]} gap={13} fill={C.white} />
        <rect x="14" y="140" width="148" height="112" rx="12" fill={C.white} />
        <Lines x={28} y={156} widths={[118, 104, 112, 70]} gap={14} />
        {["1", "2", "3"].map((n, i) => (
          <g key={n} transform={`translate(${28 + i * 34} 220)`}>
            <rect width="28" height="20" rx="10" fill={C.pale} />
            <text x="14" y="14.5" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.deep}>
              {n}
            </text>
          </g>
        ))}
        <rect x="14" y="264" width="168" height="70" rx="12" fill={C.ink} />
        <path d="M30 284q-3-10 4-13 1 7 7 8h10q6-1 7-8 7 3 4 13a17 17 0 1 1-32 0z" fill={C.coral} />
        <Lines x={76} y={282} widths={[90, 72, 44]} gap={14} fill={C.grey} />
        <rect x="14" y="348" width="168" height="28" rx="14" fill={C.white} stroke={C.grey} />
      </Phone>
    </Scene>
  );
}

/** ESPN athlete imaging: pose keypoints tracked over a runner. */
function AthleteArt() {
  const joints: [number, number, number, string][] = [
    [214, 74, 0, C.sun], // 0 head
    [196, 118, 8, C.sun], // 1 neck
    [146, 138, 7, C.sun], // 2 back elbow
    [126, 184, 7, C.sun], // 3 back wrist
    [236, 158, 7, C.sun], // 4 front elbow
    [272, 124, 7, C.sun], // 5 front wrist
    [172, 206, 8, C.sun], // 6 hip
    [232, 226, 7, C.sun], // 7 front knee
    [216, 290, 7, C.sun], // 8 front ankle
    [136, 254, 7, C.sun], // 9 back knee
    [78, 260, 7, C.sun], // 10 back ankle
  ];
  const limb = (a: number, b: number, w: number, stroke: string) => (
    <line
      key={`${a}${b}`}
      x1={joints[a][0]}
      y1={joints[a][1]}
      x2={joints[b][0]}
      y2={joints[b][1]}
      stroke={stroke}
      strokeWidth={w}
      strokeLinecap="round"
    />
  );
  return (
    <Scene w={340} h={340} bg={C.coal}>
      <path d="M0 0h340v196L0 252z" fill="#3b4050" />
      <g fill={C.white} opacity="0.16">
        <path d="M20 0h44l90 226-60 10z" />
        <path d="M276 0h-44l-90 226 70-12z" />
      </g>
      <path d="M0 252l340-56v144H0z" fill={C.leaf} />
      <path d="M0 316l340-34" stroke={C.white} strokeWidth="5" opacity="0.7" />
      {limb(1, 2, 22, C.skin)}
      {limb(2, 3, 18, C.skin)}
      {limb(6, 9, 30, C.white)}
      {limb(9, 10, 20, C.skin)}
      {limb(1, 6, 52, C.blue)}
      {limb(6, 7, 32, C.white)}
      {limb(7, 8, 21, C.skin)}
      {limb(1, 4, 22, C.skin)}
      {limb(4, 5, 18, C.skin)}
      <circle cx="214" cy="74" r="27" fill={C.skin} />
      <path d="M188 72a27 27 0 0 1 50-12q-22 0-30 8-6 8-20 4z" fill={C.ink} />
      <path d="M204 290h32q6 12-4 14h-32zM62 250l14-6 10 30-14 8z" fill={C.sun} />
      <Graph
        nodes={joints.slice(1)}
        edges={[[0, 1], [1, 2], [0, 3], [3, 4], [0, 5], [5, 6], [6, 7], [5, 8], [8, 9]]}
        stroke={C.sun}
        width={3}
      />
      <path d="M50 66V36h30M260 36h30v30M290 292v30h-30M80 322H50v-30" fill="none" stroke={C.white} strokeWidth="5" />
    </Scene>
  );
}

/** LunarScan: subdomains mapped around a target by a radar sweep. */
function ScannerArt() {
  return (
    <Scene w={480} h={400} bg="#cdd3e2">
      <rect y="330" width="480" height="70" fill={C.white} />
      <Monitor x={58} y={46} w={364} h={236} screen={C.ink}>
        <g fill="none" stroke={C.blue} strokeWidth="2">
          <circle cx="128" cy="118" r="96" />
          <circle cx="128" cy="118" r="64" />
          <circle cx="128" cy="118" r="32" />
          <path d="M32 118h192M128 22v192" opacity="0.6" />
        </g>
        <path d="M128 118L176 35a96 96 0 0 1 43 53z" fill={C.blue} opacity="0.6" />
        <Graph
          nodes={[
            [128, 118, 11, C.white],
            [182, 76, 7, C.coral],
            [72, 84, 6, C.pale],
            [92, 176, 6, C.pale],
            [174, 160, 7, C.sun],
            [52, 130, 5, C.pale],
          ]}
          edges={[[0, 1], [0, 2], [0, 3], [0, 4], [2, 5]]}
          stroke={C.mid}
          width={2}
        />
        {[C.coral, C.sun, C.pale, C.pale].map((c, i) => (
          <g key={i} transform={`translate(248 ${26 + i * 50})`}>
            <rect width="98" height="38" fill={C.coal} />
            <rect width="5" height="38" fill={c} />
            <Lines x={16} y={11} widths={[64 - i * 7, 42 + i * 5]} gap={11} t={5} fill={C.mid} />
          </g>
        ))}
      </Monitor>
      <Cup x={400} y={300} />
    </Scene>
  );
}

/** ecrew.ai: a sales forecast with its confidence band and SHAP-style bars. */
function ForecastArt() {
  return (
    <Scene w={520} h={340} bg={C.wall}>
      <rect y="262" width="520" height="78" fill={C.desk} />
      <Plant x={462} y={232} s={1.1} />
      <Laptop x={92} y={40} w={310} h={206}>
        <Lines x={20} y={18} widths={[92]} t={10} fill={C.ink} />
        <path d="M20 160h270M20 118h270M20 76h270" stroke={C.card} strokeWidth="2" />
        <path d="M172 100L210 78 250 66 290 34V106L250 112 210 112z" fill={C.pale} />
        <path d="M20 146l30-18 30 10 32-32 30 14 30-20" fill="none" stroke={C.ink} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M172 100l38-6 40-8 40-18" fill="none" stroke={C.blue} strokeWidth="5" strokeDasharray="9 8" strokeLinecap="round" />
        <circle cx="172" cy="100" r="8" fill={C.sun} stroke={C.ink} strokeWidth="3" />
        <g>
          <rect x="110" y="172" width="76" height="9" fill={C.coral} />
          <rect x="66" y="185" width="44" height="9" fill={C.blue} />
          <rect x="186" y="172" width="40" height="9" fill={C.coral} opacity="0.5" />
          <path d="M110 168v30" stroke={C.ink} strokeWidth="2" />
        </g>
      </Laptop>
      <Cup x={24} y={252} />
    </Scene>
  );
}

const PROJECT_ART: Record<string, () => ReactNode> = {
  fiserv: EstimationArt,
  "ai-health-writer": HealthWriterArt,
  "optikka-espn": AthleteArt,
  lunarscan: ScannerArt,
  ecrew: ForecastArt,
};

/** Artwork for a featured project, or a generic scene for one without its own. */
export function ProjectArt({ slug }: { slug: string }) {
  const Art = PROJECT_ART[slug] ?? NeuralArt;
  return <Art />;
}

/* ---------- Experience ---------- */

/** Web work: a shop page being laid out. */
function StorefrontArt() {
  return (
    <Scene w={320} h={360} bg="#dcd3ca">
      <g transform="rotate(-8 160 180)">
        <rect x="38" y="48" width="250" height="262" fill={C.ink} opacity="0.14" />
        <rect x="30" y="38" width="250" height="262" fill={C.white} />
        <rect x="30" y="38" width="250" height="24" fill={C.ink} />
        {[C.coral, C.sun, C.pale].map((c, i) => (
          <circle key={c} cx={46 + i * 16} cy="50" r="5" fill={c} />
        ))}
        <rect x="46" y="78" width="218" height="74" fill={C.blue} />
        <Lines x={60} y={96} widths={[96, 66]} gap={17} t={9} fill={C.white} />
        <rect x="60" y="130" width="44" height="13" rx="6.5" fill={C.sun} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${46 + i * 76} 166)`}>
            <rect width="66" height="66" fill={[C.card, C.pale, C.card][i]} />
            <path d="M20 26h26l5 28H15zM26 26a7 9 0 0 1 14 0" fill="none" stroke={C.ink} strokeWidth="3" />
            <Lines x={0} y={76} widths={[52, 34]} gap={12} />
          </g>
        ))}
      </g>
      <g transform="translate(206 268) rotate(-38)">
        <rect width="128" height="15" rx="3" fill={C.sun} />
        <path d="M0 0v15L-20 7.5z" fill={C.wood} />
        <path d="M-20 7.5l7-2.6v5.2z" fill={C.ink} />
      </g>
    </Scene>
  );
}

/** Data validation: a sheet of rows being checked, with one flagged. */
function ValidationArt() {
  return (
    <Scene w={320} h={360} bg="#e9dcc0">
      <g transform="rotate(7 160 180)">
        <rect x="32" y="40" width="268" height="290" fill={C.ink} opacity="0.12" />
        <rect x="24" y="30" width="268" height="290" fill={C.white} />
        <rect x="24" y="30" width="268" height="36" fill={C.deep} />
        <Lines x={42} y={45} widths={[48]} fill={C.white} />
        <Lines x={120} y={45} widths={[40]} fill={C.white} />
        <Lines x={190} y={45} widths={[32]} fill={C.white} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <g key={i} transform={`translate(24 ${66 + i * 36})`}>
            {i === 3 && <rect width="268" height="36" fill={C.sun} />}
            <path d="M0 36h268" stroke={C.card} strokeWidth="2" />
            <Lines x={18} y={15} widths={[56 - ((i * 7) % 20)]} />
            <Lines x={96} y={15} widths={[36 + ((i * 11) % 16)]} />
            <Lines x={166} y={15} widths={[42 - ((i * 5) % 14)]} />
            {i === 3 ? (
              <path d="M238 10l14 14M252 10l-14 14" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
            ) : (
              <path d="M236 18l7 7 12-14" fill="none" stroke={C.leaf} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            )}
          </g>
        ))}
      </g>
    </Scene>
  );
}

/** Returns tracking: a phone scanning a parcel label. */
function ParcelScanArt() {
  const bars = [4, 9, 3, 6, 12, 4, 7, 3, 10, 5, 8, 3, 6, 11, 4];
  const barcode = bars.map((w, i) => ({ w, x: bars.slice(0, i).reduce((sum, b) => sum + b + 3, 0) }));
  return (
    <Scene w={320} h={360} bg={C.wall}>
      <rect y="230" width="320" height="130" fill="#cfd3dc" />
      <path d="M14 150h292v180H14z" fill={C.wood} />
      <path d="M14 150h292v22H14z" fill="#c79f76" />
      <path d="M138 150h44v62h-44z" fill="#ecd6bb" />
      <Phone x={98} y={46} w={138} h={262} tilt={-7} screen={C.ink}>
        <rect x="12" y="66" width="114" height="116" fill={C.white} />
        <g transform="translate(18 82) scale(0.72)" fill={C.ink}>
          {barcode.map(({ x, w }) => (
            <rect key={x} x={x} width={w} height="80" />
          ))}
        </g>
        <Lines x={20} y={152} widths={[84, 56]} gap={12} />
        <path d="M4 124h130" stroke={C.coral} strokeWidth="5" />
        <rect x="26" y="204" width="86" height="30" rx="15" fill={C.sun} />
      </Phone>
    </Scene>
  );
}

/** Agents at work on the main screen of a tidy desk. */
function AgentDeskArt() {
  return (
    <Scene w={320} h={360} bg="#dfe1e8">
      <path d="M0 34h196v10H0z" fill={C.wood} />
      <path d="M24 34V2h14v32zM42 34V10h12v24zM58 34V-4h16v38z" fill={C.blue} />
      <path d="M78 34l12-34 12 4-10 30z" fill={C.coral} />
      <rect y="284" width="320" height="76" fill={C.wood} />
      <rect y="284" width="320" height="7" fill="#c79f76" />
      <Monitor x={58} y={82} w={206} h={140} screen={C.deep}>
        <Graph
          nodes={[
            [103, 70, 19, C.sun],
            [38, 34, 12, C.white],
            [38, 106, 12, C.white],
            [168, 34, 12, C.white],
            [168, 106, 12, C.coral],
          ]}
          edges={[[0, 1], [0, 2], [0, 3], [0, 4]]}
          stroke={C.pale}
          width={3}
        />
        <path d="M95 70l6 7 11-14" fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </Monitor>
      <rect x="84" y="300" width="130" height="18" rx="4" fill={C.ink} />
      <rect x="226" y="301" width="22" height="16" rx="8" fill={C.ink} />
      <path d="M286 284V168l-34-34" fill="none" stroke={C.ink} strokeWidth="6" strokeLinejoin="round" />
      <path d="M232 138l26-26 12 12-20 34z" fill={C.sun} />
      <rect x="268" y="278" width="36" height="8" rx="3" fill={C.ink} />
    </Scene>
  );
}

/** One scene per job, oldest first; repeats if more jobs are added. */
const JOB_ART = [StorefrontArt, ValidationArt, ParcelScanArt, AgentDeskArt];

export function JobArt({ index }: { index: number }) {
  const Art = JOB_ART[index % JOB_ART.length];
  return <Art />;
}

/* ---------- Education ---------- */

/** Mechatronics: a robot arm lifting a part. */
export function RobotArmArt() {
  return (
    <Scene w={320} h={320}>
      <rect y="256" width="320" height="64" fill={C.coal} />
      <circle cx="248" cy="78" r="34" fill="none" stroke={C.grey} strokeWidth="17" />
      <circle cx="248" cy="78" r="47" fill="none" stroke={C.grey} strokeWidth="13" strokeDasharray="18.4 18.4" />
      <path d="M52 256h104l-14-38H66z" fill={C.ink} />
      <path d="M104 214L78 122" stroke={C.sun} strokeWidth="32" strokeLinecap="round" />
      <path d="M78 122l108-42" stroke={C.sun} strokeWidth="26" strokeLinecap="round" />
      <path d="M186 80v56" stroke={C.ink} strokeWidth="13" />
      <path d="M162 164v-24h48v24" fill="none" stroke={C.ink} strokeWidth="11" />
      <rect x="169" y="158" width="34" height="34" fill={C.blue} />
      <g fill={C.ink}>
        <circle cx="104" cy="214" r="12" />
        <circle cx="78" cy="122" r="12" />
        <circle cx="186" cy="80" r="11" />
      </g>
      <rect x="196" y="246" width="96" height="10" fill={C.grey} />
    </Scene>
  );
}

/** Agentic AI: an agent loop in a terminal, calling its tools. */
export function AgentLoopArt() {
  return (
    <Scene w={320} h={420} bg={C.desk}>
      <rect x="0" y="300" width="320" height="120" fill={C.wood} />
      <g transform="rotate(-5 160 200)">
        <rect x="44" y="60" width="250" height="310" rx="14" fill={C.ink} opacity="0.15" />
        <rect x="34" y="46" width="250" height="310" rx="14" fill={C.ink} />
        {[C.coral, C.sun, C.pale].map((c, i) => (
          <circle key={c} cx={58 + i * 18} cy="70" r="6" fill={c} />
        ))}
        <circle cx="159" cy="186" r="76" fill="none" stroke={C.blue} strokeWidth="7" strokeDasharray="100 19" />
        <rect x="119" y="156" width="80" height="62" rx="16" fill={C.sun} />
        <path d="M159 156v-17" stroke={C.sun} strokeWidth="6" />
        <circle cx="159" cy="134" r="8" fill={C.sun} />
        <circle cx="143" cy="184" r="7" fill={C.ink} />
        <circle cx="175" cy="184" r="7" fill={C.ink} />
        <path d="M145 203h28" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
        <Code
          x={60}
          y={290}
          rows={[
            [[0, 14, C.sun], [22, 96, C.white]],
            [[0, 14, C.sun], [22, 60, C.white], [90, 46, C.blue]],
            [[0, 14, C.sun], [22, 34, C.white]],
          ]}
          gap={18}
        />
      </g>
    </Scene>
  );
}

/** Analytics: a BI dashboard on a tablet. */
export function DashboardArt() {
  return (
    <Scene w={360} h={280} bg="#e3e0da">
      <g transform="rotate(-9 180 140)">
        <rect x="48" y="36" width="286" height="214" rx="16" fill={C.ink} opacity="0.15" />
        <rect x="38" y="26" width="286" height="214" rx="16" fill={C.ink} />
        <rect x="50" y="38" width="262" height="190" fill={C.white} />
        <Lines x={64} y={52} widths={[84]} t={9} fill={C.ink} />
        <g fill={C.blue}>
          <rect x="66" y="150" width="20" height="62" />
          <rect x="94" y="122" width="20" height="90" />
          <rect x="122" y="136" width="20" height="76" />
          <rect x="150" y="88" width="20" height="124" fill={C.ink} />
        </g>
        <circle cx="248" cy="104" r="34" fill={C.pale} />
        <path d="M248 104V70a34 34 0 0 1 29 52z" fill={C.coral} />
        <path d="M198 198l26-20 24 10 46-34" fill="none" stroke={C.sun} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Scene>
  );
}

/** Certificates: a small stack with a ribbon. */
export function CertificateArt() {
  return (
    <Scene w={320} h={250} bg={C.coal}>
      <rect x="54" y="40" width="222" height="154" fill={C.grey} transform="rotate(9 160 120)" />
      <rect x="50" y="42" width="222" height="154" fill={C.card} transform="rotate(3 160 120)" />
      <g transform="rotate(-4 160 120)">
        <rect x="46" y="44" width="222" height="154" fill={C.white} />
        <rect x="57" y="55" width="200" height="132" fill="none" stroke={C.blue} strokeWidth="3" />
        <Lines x={96} y={76} widths={[122]} t={11} fill={C.ink} />
        <Lines x={108} y={102} widths={[98, 98, 98]} gap={13} t={5} />
        <path d="M76 168q16-14 24 0t24-4" fill="none" stroke={C.ink} strokeWidth="3" />
        <path d="M208 158l-9 56 21-13 21 13-9-56z" fill={C.coral} />
        <circle cx="220" cy="156" r="23" fill={C.sun} />
        <circle cx="220" cy="156" r="14" fill="none" stroke={C.ink} strokeWidth="3" />
      </g>
    </Scene>
  );
}
