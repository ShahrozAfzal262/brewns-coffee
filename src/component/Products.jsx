import { useId } from 'react'

/* brewns packaging, drawn in SVG so the logo and print match the brand. */

const uid = (id) => id.replace(/[^a-zA-Z0-9]/g, '')

function Grain({ id }) {
  return (
    <filter id={id} x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
  )
}

const mono = { fontFamily: "'Space Mono', monospace" }
const sans = { fontFamily: 'Archivo, sans-serif', fontWeight: 800 }
const script = { fontFamily: "'Allura', cursive" }

export function BrewnsBag({ className = '', label = 'Slow Roast' }) {
  const id = uid(useId())
  const body = 'M30 52 L370 52 L384 588 Q384 612 360 612 L40 612 Q16 612 16 588 Z'
  return (
    <svg className={className} viewBox="0 0 400 640" aria-label="brewns slow roast coffee bag" role="img">
      <defs>
        <linearGradient id={`${id}side`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.28" />
          <stop offset="0.12" stopColor="#000" stopOpacity="0.06" />
          <stop offset="0.42" stopColor="#fff" stopOpacity="0.2" />
          <stop offset="0.7" stopColor="#000" stopOpacity="0.03" />
          <stop offset="0.88" stopColor="#000" stopOpacity="0.14" />
          <stop offset="1" stopColor="#000" stopOpacity="0.34" />
        </linearGradient>
        <linearGradient id={`${id}top`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.16" />
          <stop offset="0.18" stopColor="#000" stopOpacity="0" />
          <stop offset="0.85" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id={`${id}seal`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#d9dce4" />
          <stop offset="1" stopColor="#f2f3f6" />
        </linearGradient>
        <pattern id={`${id}crimp`} width="4" height="10" patternUnits="userSpaceOnUse">
          <rect width="2" height="10" fill="#000" opacity="0.06" />
        </pattern>
        <clipPath id={`${id}clip`}>
          <path d={body} />
        </clipPath>
        <filter id={`${id}soft`}>
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <Grain id={`${id}grain`} />
      </defs>

      {/* top seal */}
      <path d="M36 8 L364 8 L370 52 L30 52 Z" fill={`url(#${id}seal)`} />
      <path d="M36 8 L364 8 L366 26 L34 26 Z" fill={`url(#${id}crimp)`} />
      <path d="M33 30 L367 30" stroke="#c4c8d2" strokeWidth="1" />

      {/* body */}
      <path d={body} fill="#f3f4f7" />
      <g clipPath={`url(#${id}clip)`}>
        {/* soft wrinkles in the paper */}
        <g filter={`url(#${id}soft)`} opacity="0.55">
          <path d="M70 60 Q90 200 60 330" stroke="#fff" strokeWidth="16" fill="none" />
          <path d="M300 70 Q330 240 310 420" stroke="#c9ccd6" strokeWidth="12" fill="none" />
          <path d="M150 520 Q220 560 330 540" stroke="#d2d5de" strokeWidth="14" fill="none" />
        </g>

        {/* label band */}
        <rect x="64" y="70" width="272" height="58" fill="#2a2e3a" />
        <text x="80" y="108" fill="#eef0f5" fontSize="27" style={{ ...sans, fontStretch: '88%', textTransform: 'uppercase' }} letterSpacing="-0.5">
          {label}
        </text>
        <g fill="#eef0f5" opacity="0.85">
          <rect x="300" y="92" width="9" height="9" />
          <rect x="314" y="92" width="9" height="9" />
        </g>
        <text x="80" y="144" fontSize="8" fill="#5f6475" style={mono} letterSpacing="1">
          250 G · MEDIUM ROAST · ESPRESSO &amp; FILTER
        </text>

        {/* wordmark */}
        <text x="200" y="262" textAnchor="middle" fontSize="70" fill="#22263a" style={sans} letterSpacing="-2.5">
          brewns
        </text>
        <text x="322" y="226" fontSize="12" fill="#22263a" style={sans}>®</text>
        <text x="200" y="292" textAnchor="middle" fontSize="12" fill="#3d4254" style={mono} letterSpacing="6">
          COFFEE HOUSE
        </text>

        {/* hand-written roast name */}
        <g transform="rotate(-7 200 400)" fill="#2b2f3d">
          <text x="150" y="372" textAnchor="middle" fontSize="92" style={script}>slow</text>
          <text x="232" y="440" textAnchor="middle" fontSize="92" style={script}>roast</text>
        </g>

        {/* details */}
        <g style={mono} fontSize="8.5" fill="#4a4f60" letterSpacing="0.4">
          <text x="40" y="490">CRAFT ROASTED IN</text>
          <text x="40" y="504">SMALL BATCHES, DESIGNED</text>
          <text x="40" y="518">FOR CLEAN SWEETNESS,</text>
          <text x="40" y="532">BALANCED ACIDITY AND</text>
          <text x="40" y="546">A SMOOTH FINISH.</text>
          <text x="232" y="490">FLAVOR NOTES</text>
          <text x="232" y="516">CARAMEL</text>
          <text x="232" y="530">BROWN SUGAR</text>
          <text x="232" y="544">ROASTED ALMOND</text>
          <text x="112" y="592" textAnchor="middle">WHOLE BEAN</text>
          <text x="292" y="592" textAnchor="middle">ROASTED IN LAHORE</text>
        </g>
        <g stroke="#9ea3b2" strokeWidth="0.8">
          <line x1="214" y1="476" x2="214" y2="556" />
          <line x1="232" y1="499" x2="350" y2="499" />
          <line x1="30" y1="566" x2="372" y2="566" />
          <line x1="202" y1="574" x2="202" y2="602" />
        </g>

        {/* lighting + paper texture on top of the print */}
        <rect x="0" y="0" width="400" height="640" fill={`url(#${id}side)`} />
        <rect x="0" y="0" width="400" height="640" fill={`url(#${id}top)`} />
        <rect x="0" y="0" width="400" height="640" filter={`url(#${id}grain)`} opacity="0.09" style={{ mixBlendMode: 'multiply' }} />
      </g>
    </svg>
  )
}

/* Distance (in drawing px) the print travels for one full turn of the cup. */
const WRAP = 440

/* Two cup sizes: the tall 12 oz cup (hero) and a short, wide 8 oz cup
   (the city scene, like the reference). Only the body and print rows differ. */
const CUP = {
  tall: {
    h: 440,
    body: 'M40 96 L260 96 L238 408 Q150 424 62 408 Z',
    logo: 196, reg: 168, house: 218, line1: 240, good1: 266, good2: 279,
    line2: 326, vline: [336, 376], size: 358, brewed: [352, 364], label: '12 OZ',
  },
  short: {
    h: 330,
    body: 'M42 96 L258 96 L244 302 Q150 314 56 302 Z',
    logo: 170, reg: 142, house: 190, line1: 205, good1: 224, good2: 236,
    line2: 254, vline: [262, 292], size: 281, brewed: [275, 287], label: '8 OZ',
  },
}

/* turn: how far the cup has spun on its own axis, in px of the 300-wide
   drawing; WRAP px is one full turn. 0 = logo facing front. The print is
   drawn three times side by side so it wraps round without a gap.
   top: 0–1, how much of the lid's top we see (1 = looking down on it more).
   short: use the short, wide cup. */
export function BrewnsCup({ className = '', turn = 0, top = 0, short = false }) {
  const id = uid(useId())
  const L = short ? CUP.short : CUP.tall
  const offset = ((((turn + WRAP / 2) % WRAP) + WRAP) % WRAP) - WRAP / 2
  const body = L.body
  const band = 'M28 60 Q28 52 36 52 L264 52 Q272 52 272 60 L276 88 L280 92 Q280 98 274 98 L26 98 Q20 98 20 92 L24 88 Z'

  // The lid turns with the cup. Its sip hole travels round the top (front
  // of the oval = bottom edge), and the ridges and seam on its side slide
  // along with the print.
  const angle = (offset / WRAP) * Math.PI * 2
  const holeA = Math.PI + 1 + angle
  const holeX = 150 + 54 * Math.sin(holeA)
  const holeY = 46 + (9 + top * 7) * Math.cos(holeA)
  const ridgeShift = ((offset % 12) + 12) % 12
  const ridges = Array.from({ length: 24 }, (_, i) => 18 + i * 12 + ridgeShift)

  return (
    <svg className={className} viewBox={`0 0 300 ${L.h}`} aria-label="brewns takeaway coffee cup" role="img">
      <defs>
        <linearGradient id={`${id}cyl`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.42" />
          <stop offset="0.14" stopColor="#000" stopOpacity="0.1" />
          <stop offset="0.38" stopColor="#fff" stopOpacity="0.25" />
          <stop offset="0.62" stopColor="#000" stopOpacity="0" />
          <stop offset="0.86" stopColor="#000" stopOpacity="0.18" />
          <stop offset="1" stopColor="#000" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id={`${id}lid`} x1="0" x2="1">
          <stop offset="0" stopColor="#050506" />
          <stop offset="0.32" stopColor="#3b3c42" />
          <stop offset="0.55" stopColor="#141418" />
          <stop offset="1" stopColor="#030304" />
        </linearGradient>
        <radialGradient id={`${id}dome`} cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#4a4b52" />
          <stop offset="0.6" stopColor="#141418" />
          <stop offset="1" stopColor="#060607" />
        </radialGradient>
        <linearGradient id={`${id}rim`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.35" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <path d={body} />
        </clipPath>
        <clipPath id={`${id}band`}>
          <path d={band} />
        </clipPath>
        <Grain id={`${id}grain`} />
      </defs>

      {/* body */}
      <path d={body} fill="#f4f5f8" />
      <g clipPath={`url(#${id}clip)`}>
        {[-1, 0, 1].map((k) => (
          <g key={k} transform={`translate(${offset + k * WRAP} 0)`}>
            <text x="150" y={L.logo} textAnchor="middle" fontSize="52" fill="#22263a" style={sans} letterSpacing="-2">
              brewns
            </text>
            <text x="236" y={L.reg} fontSize="9" fill="#22263a" style={sans}>®</text>
            <text x="150" y={L.house} textAnchor="middle" fontSize="9.5" fill="#3d4254" style={mono} letterSpacing="4.5">
              COFFEE HOUSE
            </text>
            <g style={mono} fontSize="8" fill="#5a5f70" letterSpacing="0.6">
              <text x="150" y={L.good1} textAnchor="middle">GOOD COFFEE</text>
              <text x="150" y={L.good2} textAnchor="middle">GOOD MOOD</text>
              <text x="108" y={L.size} textAnchor="middle">{L.label}</text>
              <text x="194" y={L.brewed[0]} textAnchor="middle">BREWED</text>
              <text x="194" y={L.brewed[1]} textAnchor="middle">DAILY</text>
            </g>
            <g stroke="#a3a8b6" strokeWidth="0.8">
              <line x1="84" y1={L.line1} x2="216" y2={L.line1} />
              <line x1="70" y1={L.line2} x2="230" y2={L.line2} />
              <line x1="150" y1={L.vline[0]} x2="150" y2={L.vline[1]} />
            </g>
          </g>
        ))}
        <rect x="0" y="96" width="300" height="26" fill={`url(#${id}rim)`} />
        <rect x="0" y="0" width="300" height={L.h} fill={`url(#${id}cyl)`} />
        <rect x="0" y="0" width="300" height={L.h} filter={`url(#${id}grain)`} opacity="0.08" style={{ mixBlendMode: 'multiply' }} />
      </g>

      {/* lid */}
      <path d="M28 60 Q28 52 36 52 L264 52 Q272 52 272 60 L276 88 L24 88 Z" fill={`url(#${id}lid)`} />
      <rect x="20" y="86" width="260" height="12" rx="6" fill={`url(#${id}lid)`} />
      {/* side of the lid: ridges + seam that turn with the cup */}
      <g clipPath={`url(#${id}band)`}>
        <g stroke="#fff" strokeOpacity="0.07" strokeWidth="1.5">
          {ridges.map((x) => (
            <line key={x} x1={x} y1="54" x2={x} y2="97" />
          ))}
        </g>
        {[-1, 0, 1].map((k) => (
          <rect key={k} x={148 + offset + k * WRAP} y="54" width="4" height="44" fill="#fff" fillOpacity="0.16" />
        ))}
        <rect x="0" y="40" width="300" height="70" fill={`url(#${id}cyl)`} />
      </g>
      <ellipse cx="150" cy="50" rx="114" ry={20 + top * 16} fill={`url(#${id}dome)`} />
      <ellipse cx="150" cy="46" rx="86" ry={13 + top * 11} fill="none" stroke="#2a2b30" strokeWidth="2" />
      {/* sip hole, travelling round the top as the cup turns */}
      <ellipse cx={holeX} cy={holeY} rx="17" ry={4.6 + top * 3.4} fill="#0c0c0f" stroke="#2c2d33" strokeWidth="1" />
      <g stroke="#000" strokeOpacity="0.45" strokeWidth="1">
        <line x1="30" y1="66" x2="270" y2="66" />
        <line x1="27" y1="76" x2="273" y2="76" />
      </g>
      <path d="M60 60 Q120 56 150 57" stroke="#fff" strokeOpacity="0.12" strokeWidth="3" fill="none" />
    </svg>
  )
}
