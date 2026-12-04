/**
 * Arte vetorial do produto: pouch preto fosco com valvula desgaseificadora,
 * em cena de estudio (madeira, graos e luz quente lateral).
 * Sem rotulo, como o cafe e vendido.
 */

/* ---------------------------------------------------------------- defs */
function SceneDefs({ u }: { u: string }) {
  return (
    <defs>
      {/* corpo do pacote: cilindro com luz vinda da esquerda */}
      <linearGradient id={`${u}-body`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#000000" />
        <stop offset="4%" stopColor="#3C3C42" />
        <stop offset="10%" stopColor="#5E5E67" />
        <stop offset="20%" stopColor="#35353C" />
        <stop offset="38%" stopColor="#1A1A1E" />
        <stop offset="58%" stopColor="#101013" />
        <stop offset="76%" stopColor="#26262B" />
        <stop offset="90%" stopColor="#3A3A41" />
        <stop offset="97%" stopColor="#141417" />
        <stop offset="100%" stopColor="#000000" />
      </linearGradient>

      {/* luz quente refletida, vinda do canto superior esquerdo */}
      <linearGradient id={`${u}-warm`} x1="0" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#E0A264" stopOpacity=".30" />
        <stop offset="40%" stopColor="#C87F3F" stopOpacity=".07" />
        <stop offset="100%" stopColor="#C87F3F" stopOpacity="0" />
      </linearGradient>

      {/* faixa especular */}
      <linearGradient id={`${u}-spec`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#fff" stopOpacity="0" />
        <stop offset="45%" stopColor="#fff" stopOpacity=".16" />
        <stop offset="100%" stopColor="#fff" stopOpacity="0" />
      </linearGradient>

      <linearGradient id={`${u}-seal`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2E2E34" />
        <stop offset="45%" stopColor="#15151A" />
        <stop offset="100%" stopColor="#09090B" />
      </linearGradient>

      <linearGradient id={`${u}-gusset`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1C1C21" />
        <stop offset="100%" stopColor="#030304" />
      </linearGradient>

      <radialGradient id={`${u}-valve`} cx=".35" cy=".3" r=".8">
        <stop offset="0%" stopColor="#52525C" />
        <stop offset="55%" stopColor="#222227" />
        <stop offset="100%" stopColor="#09090B" />
      </radialGradient>

      <clipPath id={`${u}-clip`}>
        <path d="M52 78 h196 c5 0 8 3 8 8 v292 c0 6-4 10-10 10 H54 c-6 0-10-4-10-10 V86 c0-5 3-8 8-8 Z" />
      </clipPath>
      <filter id={`${u}-soft`} x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="14" />
      </filter>
      <filter id={`${u}-soft2`} x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
      <filter id={`${u}-dof`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="1.8" />
      </filter>
      <filter id={`${u}-bokeh`} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="22" />
      </filter>

      {/* grao de cafe reutilizavel */}
      <symbol id={`${u}-bean`} viewBox="0 0 64 44">
        <ellipse cx="32" cy="22" rx="30" ry="19.5" fill="#4A2C18" />
        <path d="M32 3.5c-6.6 6.8-9.6 11.6-9.6 18.5S25.4 33.7 32 40.5c6.6-6.8 9.6-11.6 9.6-18.5S38.6 10.3 32 3.5Z"
          fill="#1E1008" opacity=".55" />
        <path d="M32 5c-5.4 6.2-8 10.6-8 17s2.6 10.8 8 17"
          fill="none" stroke="#120904" strokeWidth="2.6" strokeLinecap="round" />
        <ellipse cx="21" cy="12" rx="10" ry="5.5" fill="#C98A52" opacity=".38" />
        <ellipse cx="44" cy="31" rx="9" ry="5" fill="#000" opacity=".30" />
      </symbol>
    </defs>
  );
}

/* ---------------------------------------------------------------- pouch */
function PouchBody({ u }: { u: string }) {
  // silhueta tipo stand-up pouch de fundo chato: lados retos, cantos suaves,
  // selo largo no topo e base reta.
  const SIL = 'M52 78 h196 c5 0 8 3 8 8 v292 c0 6-4 10-10 10 H54 c-6 0-10-4-10-10 V86 c0-5 3-8 8-8 Z';
  return (
    <g>
      {/* sombra de contato na mesa */}
      <ellipse cx="150" cy="390" rx="122" ry="18" fill="#000" opacity=".7" filter={`url(#${u}-soft)`} />

      {/* corpo */}
      <path d={SIL} fill={`url(#${u}-body)`} />
      <path d={SIL} fill={`url(#${u}-warm)`} />

      {/* vincos: sombras largas e difusas, sem risco duro */}
      <g filter={`url(#${u}-soft2)`} opacity=".42" clipPath={`url(#${u}-clip)`}>
        <path d="M96 104 C116 150 104 198 126 244 C144 282 130 330 148 372" stroke="#000" strokeWidth="18" fill="none" strokeLinecap="round" />
        <path d="M204 120 C190 160 202 200 188 242" stroke="#000" strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d="M104 318 C142 334 174 320 204 344" stroke="#000" strokeWidth="13" fill="none" strokeLinecap="round" />
      </g>
      <g filter={`url(#${u}-soft2)`} opacity=".18" clipPath={`url(#${u}-clip)`}>
        <path d="M80 116 C100 158 90 202 112 248" stroke="#fff" strokeWidth="12" fill="none" strokeLinecap="round" />
        <path d="M224 152 C210 188 222 226 206 264" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" />
      </g>

      {/* faixa especular vertical */}
      <path d="M72 80 h40 v300 h-36 Z" fill={`url(#${u}-spec)`} filter={`url(#${u}-soft2)`} />

      {/* dobras laterais do gusset */}
      <path d="M44 86 c0-5 3-8 8-8 h20 v310 H54 c-6 0-10-4-10-10 Z" fill="#000" opacity=".30" />
      <path d="M232 78 h16 c5 0 8 3 8 8 v292 c0 6-4 10-10 10 h-14 Z" fill="#000" opacity=".40" />
      <line x1="72" y1="84" x2="72" y2="384" stroke="#A8A8B4" strokeWidth="1" opacity=".16" />
      <line x1="230" y1="84" x2="230" y2="384" stroke="#000" strokeWidth="1.5" opacity=".35" />

      {/* base reta (fundo chato) */}
      <path d="M44 352 h212 v26 c0 6-4 10-10 10 H54 c-6 0-10-4-10-10 Z" fill={`url(#${u}-gusset)`} />
      <line x1="46" y1="352" x2="254" y2="352" stroke="#8A8A95" strokeWidth="1.2" opacity=".26" />

      {/* selo serrilhado no topo */}
      <rect x="40" y="40" width="220" height="38" rx="5" fill={`url(#${u}-seal)`} />
      <g stroke="#000" opacity=".5" strokeWidth="1.5">
        {Array.from({ length: 36 }).map((_, i) => (
          <line key={i} x1={46 + i * 6} y1="45" x2={46 + i * 6} y2="73" />
        ))}
      </g>
      <rect x="40" y="40" width="220" height="4" rx="2" fill="#A2A2AE" opacity=".32" />
      <rect x="40" y="40" width="220" height="38" rx="5" fill="none" stroke="#6E6E79" strokeWidth="1" opacity=".35" />

      {/* rim light nas bordas */}
      <path d="M52 78 h14 v310 H54 c-6 0-10-4-10-10 V86 c0-5 3-8 8-8 Z" fill="#C2C2CE" opacity=".15" />
      <path d="M244 78 c5 0 8 3 8 8 v292 c0 6-4 10-10 10 h-2 V78 Z" fill="#EAEAF2" opacity=".14" />

      {/* impressao na frente do pacote */}
      <g textAnchor="middle" clipPath={`url(#${u}-clip)`}>
        <text x="150" y="222" fill="#C87F3F"
          fontFamily="Inter, system-ui, sans-serif" fontSize="11" fontWeight="700"
          letterSpacing="5.5">CAFÉ</text>

        <text x="150" y="258" fill="#F3EADF"
          fontFamily="Fraunces, Georgia, serif" fontSize="30" fontWeight="600"
          letterSpacing="1.5">SEM RÓTULO</text>

        <line x1="92" y1="274" x2="208" y2="274" stroke="#C87F3F" strokeWidth="1" opacity=".75" />

        <text x="150" y="294" fill="#E8DACA"
          fontFamily="Inter, system-ui, sans-serif" fontSize="10.5" fontWeight="600"
          letterSpacing="2.6" opacity=".92">MAS COM QUALIDADE</text>

        <text x="150" y="326" fill="#F3EADF"
          fontFamily="Inter, system-ui, sans-serif" fontSize="8.5" fontWeight="500"
          letterSpacing="1.8" opacity=".55">100% ARÁBICA · TORRADO E MOÍDO</text>

        <text x="150" y="344" fill="#F3EADF"
          fontFamily="Inter, system-ui, sans-serif" fontSize="9.5" fontWeight="700"
          letterSpacing="1.2" opacity=".8">250 g</text>
      </g>

      {/* valvula desgaseificadora */}
      <g transform="translate(150 158)">
        <ellipse cx="2" cy="4" rx="33" ry="31" fill="#000" opacity=".5" filter={`url(#${u}-soft2)`} />
        <circle r="30" fill={`url(#${u}-valve)`} />
        <circle r="30" fill="none" stroke="#7D7D89" strokeWidth="1.4" opacity=".55" />
        <circle r="22" fill="none" stroke="#000" strokeWidth="3.5" opacity=".6" />
        <circle r="22" fill="none" stroke="#8E8E9A" strokeWidth="1" opacity=".4" />
        <circle r="3.5" fill="#030304" />
        <path d="M-15 -17 a23 23 0 0 1 17 -8" stroke="#fff" strokeWidth="2.6" fill="none" opacity=".35" strokeLinecap="round" />
        <path d="M13 17 a21 21 0 0 1 -11 7" stroke="#fff" strokeWidth="1.6" fill="none" opacity=".14" strokeLinecap="round" />
      </g>
    </g>
  );
}

/** Pacote isolado, sem cena. */
export function Pouch({ className = '', idx = 0 }: { className?: string; idx?: number }) {
  const u = `pc${idx}`;
  return (
    <svg viewBox="0 0 300 420" className={className} aria-hidden>
      <SceneDefs u={u} />
      <PouchBody u={u} />
    </svg>
  );
}

/* ---------------------------------------------------------------- cena */
const BACK_BEANS = [
  [52, 636, 40, -22], [150, 652, 34, 34], [672, 632, 42, 14],
  [752, 656, 34, -40], [236, 642, 30, 62], [584, 646, 32, -12],
];
const FRONT_BEANS = [
  [40, 862, 62, -18], [138, 900, 54, 40], [250, 870, 48, -52],
  [372, 912, 64, 12], [498, 872, 50, 68], [614, 906, 58, -28],
  [726, 866, 52, 24], [86, 952, 48, 52], [438, 958, 44, -36],
  [674, 960, 46, 16], [312, 950, 40, 78], [560, 944, 42, -60],
];

export function PouchScene({
  units = 1,
  className = '',
  idx = 0,
}: { units?: number; className?: string; idx?: number }) {
  const u = `sc${idx}`;
  const n = Math.min(Math.max(units, 1), 4);

  const arrangement: { x: number; s: number; r: number }[][] = [
    [{ x: 400, s: 1.62, r: 0 }],
    [{ x: 300, s: 1.32, r: -5 }, { x: 508, s: 1.46, r: 4 }],
    [{ x: 222, s: 1.08, r: -9 }, { x: 400, s: 1.42, r: 0 }, { x: 578, s: 1.08, r: 9 }],
    [{ x: 176, s: 0.92, r: -12 }, { x: 330, s: 1.22, r: -4 }, { x: 476, s: 1.22, r: 4 }, { x: 628, s: 0.92, r: 12 }],
  ];
  const pouches = arrangement[n - 1];

  return (
    <svg viewBox="0 0 800 1000" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <SceneDefs u={u} />
      <defs>
        <radialGradient id={`${u}-glow`} cx=".3" cy=".22" r=".85">
          <stop offset="0%" stopColor="#6B4426" />
          <stop offset="45%" stopColor="#2A1810" />
          <stop offset="100%" stopColor="#0B0705" />
        </radialGradient>
        <linearGradient id={`${u}-wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5A3A22" />
          <stop offset="30%" stopColor="#3E2616" />
          <stop offset="100%" stopColor="#1A0F08" />
        </linearGradient>
        <linearGradient id={`${u}-vig`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000" stopOpacity=".55" />
          <stop offset="35%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity=".6" />
        </linearGradient>
      </defs>

      {/* fundo */}
      <rect width="800" height="1000" fill={`url(#${u}-glow)`} />

      {/* bokeh */}
      <g filter={`url(#${u}-bokeh)`} opacity=".55">
        <circle cx="120" cy="120" r="46" fill="#F0B978" opacity=".5" />
        <circle cx="690" cy="88" r="38" fill="#E09A52" opacity=".45" />
        <circle cx="560" cy="200" r="26" fill="#FFD9A0" opacity=".35" />
        <circle cx="250" cy="250" r="20" fill="#E8A860" opacity=".3" />
        <circle cx="740" cy="320" r="30" fill="#C87F3F" opacity=".28" />
      </g>

      {/* mesa de madeira */}
      <rect x="0" y="600" width="800" height="400" fill={`url(#${u}-wood)`} />
      <g stroke="#150C06" strokeWidth="2" opacity=".5">
        {[648, 712, 790, 876, 958].map((y) => <line key={y} x1="0" y1={y} x2="800" y2={y} />)}
      </g>
      <g stroke="#7A4F2C" strokeWidth="1" opacity=".22">
        {[652, 716, 794, 880, 962].map((y) => <line key={y} x1="0" y1={y} x2="800" y2={y} />)}
      </g>
      <rect x="0" y="600" width="800" height="24" fill="#8A5A33" opacity=".22" />

      {/* graos atras */}
      <g opacity=".9">
        {BACK_BEANS.map(([x, y, w, r], i) => (
          <use key={i} href={`#${u}-bean`} x={-w / 2} y={-w * 0.34}
            width={w} height={w * 0.69}
            transform={`translate(${x} ${y}) rotate(${r})`} />
        ))}
      </g>

      {/* pacotes */}
      {pouches.map((p, i) => (
        <g key={i} transform={`translate(${p.x} 790) scale(${p.s}) rotate(${p.r}) translate(-150 -392)`}>
          <PouchBody u={u} />
        </g>
      ))}

      {/* graos na frente, com desfoque de profundidade */}
      <g filter={`url(#${u}-dof)`}>
        {FRONT_BEANS.map(([x, y, w, r], i) => (
          <use key={i} href={`#${u}-bean`} x={-w / 2} y={-w * 0.34}
            width={w} height={w * 0.69}
            transform={`translate(${x} ${y}) rotate(${r})`} />
        ))}
      </g>

      {/* vinheta */}
      <rect width="800" height="1000" fill={`url(#${u}-vig)`} />
    </svg>
  );
}

/** Mantido para compatibilidade: composicao de pacotes sem cena. */
export function PackShot({ units = 1, className = '' }: { units?: number; className?: string }) {
  const n = Math.min(Math.max(units, 1), 4);
  const layout = [
    [{ left: '50%', scale: 1, z: 3, rotate: 0 }],
    [{ left: '36%', scale: 0.92, z: 2, rotate: -7 }, { left: '64%', scale: 1, z: 3, rotate: 6 }],
    [{ left: '28%', scale: 0.84, z: 1, rotate: -12 }, { left: '50%', scale: 1, z: 3, rotate: 0 }, { left: '72%', scale: 0.84, z: 2, rotate: 12 }],
    [{ left: '24%', scale: 0.78, z: 1, rotate: -15 }, { left: '42%', scale: 0.93, z: 2, rotate: -5 }, { left: '58%', scale: 0.93, z: 3, rotate: 5 }, { left: '76%', scale: 0.78, z: 2, rotate: 15 }],
  ][n - 1];

  return (
    <div className={`relative ${className}`} aria-hidden>
      {layout.map((l, i) => (
        <div key={i} className="absolute bottom-0 origin-bottom"
          style={{ left: l.left, zIndex: l.z, width: `${l.scale * 62}%`, transform: `translateX(-50%) rotate(${l.rotate}deg)` }}>
          <Pouch idx={i} className="h-auto w-full" />
        </div>
      ))}
    </div>
  );
}
