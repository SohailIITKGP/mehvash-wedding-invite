/**
 * Original illustrated bride for the Haldi scene — an artistic representation,
 * not a portrait. Seated on a low gaddi in a turmeric-yellow lehenga with an
 * ivory-peach dupatta and fresh-flower jewellery (phoolon ke gehne).
 * Local coordinates: (0,0) = centre of the seat top; she rises to y ≈ -300.
 * Face is intentionally featureless, like every character on the site.
 */
import { petalRing, r2 } from "@/lib/svg";

const SKIN = "#C99572";

function Marigold({ x, y, r, c = "#E8892A", c2 = "#F4B63A" }: { x: number; y: number; r: number; c?: string; c2?: string }) {
  return (
    <g transform={`translate(${r2(x)} ${r2(y)})`}>
      <circle r={r} fill={c} />
      <circle r={r * 0.68} cx={-r * 0.12} cy={-r * 0.14} fill={c2} />
      <circle r={r * 0.28} cx={-r * 0.2} cy={-r * 0.24} fill="#FFE39A" opacity="0.8" />
    </g>
  );
}

export default function HaldiBride() {
  const skirt =
    "M-36 -118 C-64 -96 -112 -50 -132 4 C-138 22 -130 38 -112 44 C-60 54 60 54 112 44 C130 38 138 22 132 4 C112 -50 64 -96 36 -118Z";
  return (
    <g>
      <defs>
        <linearGradient id="hb-lehenga" x1="0" x2="1">
          <stop offset="0" stopColor="#C9861A" />
          <stop offset="0.22" stopColor="#F2C14E" />
          <stop offset="0.4" stopColor="#E3A82C" />
          <stop offset="0.58" stopColor="#F7D16A" />
          <stop offset="0.78" stopColor="#DE9E26" />
          <stop offset="1" stopColor="#B97716" />
        </linearGradient>
        <linearGradient id="hb-choli" x1="0" x2="1">
          <stop offset="0" stopColor="#D99A2A" />
          <stop offset="0.5" stopColor="#F4C65A" />
          <stop offset="1" stopColor="#CF8F22" />
        </linearGradient>
        <linearGradient id="hb-veil" x1="0" x2="1">
          <stop offset="0" stopColor="#F2C6A4" />
          <stop offset="0.5" stopColor="#FFF1DE" />
          <stop offset="1" stopColor="#EDB894" />
        </linearGradient>
        <linearGradient id="hb-gota" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9C7430" />
          <stop offset="0.4" stopColor="#F6E2AE" />
          <stop offset="0.7" stopColor="#C8A66A" />
          <stop offset="1" stopColor="#8C6A30" />
        </linearGradient>
        <radialGradient id="hb-skin" cx="45%" cy="38%" r="65%">
          <stop offset="0" stopColor="#E0B38D" />
          <stop offset="1" stopColor={SKIN} />
        </radialGradient>
        <pattern id="hb-buti" width="18" height="20" patternUnits="userSpaceOnUse">
          <g fill="#FFF2C8" opacity="0.55">
            <path d={petalRing(5, 0, 3.2, 1.6)} transform="translate(9 6)" />
            <circle cx="0" cy="16" r="0.9" />
            <circle cx="18" cy="16" r="0.9" />
          </g>
        </pattern>
        <clipPath id="hb-skirt-clip">
          <path d={skirt} />
        </clipPath>
      </defs>

      {/* soft contact shadow on the seat */}
      <ellipse cx="0" cy="40" rx="150" ry="16" fill="#7A4A12" opacity="0.18" />

      {/* dupatta falling behind the shoulders onto the seat */}
      <g className="hb-veil-back">
        <path d="M-34 -232 C-70 -200 -96 -120 -116 -30 C-122 0 -120 24 -112 36 L112 36 C120 24 122 0 116 -30 C96 -120 70 -200 34 -232Z" fill="url(#hb-veil)" opacity="0.72" />
        <path d="M-34 -232 C-70 -200 -96 -120 -116 -30 C-122 0 -120 24 -112 36 M34 -232 C70 -200 96 -120 116 -30 C122 0 120 24 112 36" stroke="url(#hb-gota)" strokeWidth="4" fill="none" />
      </g>

      {/* lehenga, spread over the folded knees */}
      <path d={skirt} fill="url(#hb-lehenga)" stroke="#9C6414" strokeWidth="1.6" />
      <g clipPath="url(#hb-skirt-clip)">
        <rect x="-140" y="-120" width="280" height="180" fill="url(#hb-buti)" />
        <g stroke="#B97716" strokeWidth="1.2" opacity="0.5" fill="none">
          {[-4, -3, -2, -1, 1, 2, 3, 4].map((k) => (
            <path key={k} d={`M${k * 7} -118 C${k * 14} -60 ${k * 24} 0 ${k * 28} 50`} />
          ))}
        </g>
        {/* heavy gota hem */}
        <path d="M-140 26 C-60 44 60 44 140 26 L140 60 L-140 60Z" fill="url(#hb-gota)" />
        <path d="M-140 30 C-60 48 60 48 140 30" stroke="#8C3A1E" strokeWidth="1.2" fill="none" opacity="0.6" />
        {Array.from({ length: 13 }).map((_, i) => {
          const x = -120 + i * 20;
          const y = 40 - Math.cos((x / 140) * 1.4) * 8 + 4;
          return <circle key={i} cx={x} cy={r2(y)} r="2.4" fill="#D9542E" />;
        })}
      </g>

      {/* torso */}
      <path d="M-30 -214 L30 -214 C46 -204 50 -184 48 -160 C46 -140 42 -126 38 -112 L-38 -112 C-42 -126 -46 -140 -48 -160 C-50 -184 -46 -204 -30 -214Z" fill="url(#hb-choli)" />
      <path d="M-30 -214 L30 -214 C46 -204 50 -184 48 -160 C46 -140 42 -126 38 -112 L-38 -112 C-42 -126 -46 -140 -48 -160 C-50 -184 -46 -204 -30 -214Z" fill="url(#hb-buti)" />
      <rect x="-40" y="-120" width="80" height="8" fill="url(#hb-gota)" />

      {/* fresh-flower necklace: marigold choker + a longer strand of buds */}
      <path d="M-20 -212 Q0 -196 20 -212" stroke="#F4B63A" strokeWidth="7" fill="none" strokeLinecap="round" strokeDasharray="0.1 7" />
      <g>
        {Array.from({ length: 9 }).map((_, k) => {
          const t = k / 8;
          const x = -26 + t * 52;
          const y = -206 + Math.sin(t * Math.PI) * 44;
          return <circle key={k} cx={r2(x)} cy={r2(y)} r={k % 2 ? 3 : 4} fill={k % 2 ? "#FFF6E2" : "#E8892A"} />;
        })}
        <Marigold x={0} y={-158} r={7} />
      </g>

      {/* arms: hands rest together in the lap */}
      <path d="M-46 -200 C-62 -176 -66 -144 -56 -116 L-36 -104 C-44 -128 -44 -156 -38 -180Z" fill="url(#hb-choli)" />
      <path d="M46 -200 C62 -176 66 -144 56 -116 L36 -104 C44 -128 44 -156 38 -180Z" fill="url(#hb-choli)" />
      <path d="M-56 -118 C-44 -100 -24 -92 -8 -92 L-6 -80 C-28 -80 -50 -90 -62 -108Z" fill="url(#hb-skin)" />
      <path d="M56 -118 C44 -100 24 -92 8 -92 L6 -80 C28 -80 50 -90 62 -108Z" fill="url(#hb-skin)" />
      <ellipse cx="0" cy="-86" rx="14" ry="9" fill="url(#hb-skin)" />
      {/* marigold gajre on both wrists */}
      <path d="M-50 -114 L-42 -96" stroke="#F4B63A" strokeWidth="8" strokeLinecap="round" strokeDasharray="0.1 6.5" />
      <path d="M50 -114 L42 -96" stroke="#F4B63A" strokeWidth="8" strokeLinecap="round" strokeDasharray="0.1 6.5" />
      <path d="M-47 -110 L-41 -98" stroke="#E8892A" strokeWidth="5" strokeLinecap="round" strokeDasharray="0.1 6.5" strokeDashoffset="3" />
      <path d="M47 -110 L41 -98" stroke="#E8892A" strokeWidth="5" strokeLinecap="round" strokeDasharray="0.1 6.5" strokeDashoffset="3" />
      {/* a small bunch of flowers held in the lap */}
      <Marigold x={-6} y={-94} r={6} c="#F4B63A" c2="#FFD36B" />
      <Marigold x={7} y={-96} r={5} c="#F5B79A" c2="#FBD3BE" />

      {/* head */}
      <g className="hb-head">
        <rect x="-8" y="-236" width="16" height="24" fill="url(#hb-skin)" />
        <ellipse cx="0" cy="-258" rx="20" ry="25" fill="url(#hb-skin)" />
        {/* hair, parted under the dupatta */}
        <path d="M-20 -262 C-20 -284 -10 -290 0 -290 C10 -290 20 -284 20 -262 C14 -276 6 -280 0 -280 C-6 -280 -14 -276 -20 -262Z" fill="#3A2420" />
        {/* floral maang-tikka */}
        <path d="M0 -290 L0 -276" stroke="#F4B63A" strokeWidth="2" strokeDasharray="0.1 3" strokeLinecap="round" />
        <Marigold x={0} y={-272} r={4.4} />
        {/* floral earrings */}
        {[-21, 21].map((x) => (
          <g key={x}>
            <circle cx={x} cy={-252} r="3.4" fill="#E8892A" />
            <circle cx={x} cy={-244} r="2.6" fill="#FFF6E2" />
            <circle cx={x} cy={-237} r="3" fill="#F4B63A" />
          </g>
        ))}
        {/* sheer dupatta over the head */}
        <path
          className="hb-veil"
          d="M0 -300 C-30 -300 -42 -282 -44 -256 C-46 -230 -52 -212 -60 -196 C-50 -200 -42 -204 -36 -206 C-30 -222 -26 -240 -24 -262 C-22 -279 -12 -286 0 -286 C12 -286 22 -279 24 -262 C26 -240 30 -222 36 -206 C42 -204 50 -200 60 -196 C52 -212 46 -230 44 -256 C42 -282 30 -300 0 -300Z"
          fill="url(#hb-veil)"
          opacity="0.92"
        />
        <path d="M-60 -196 C-52 -212 -46 -230 -44 -256 C-42 -282 -30 -300 0 -300 C30 -300 42 -282 44 -256 C46 -230 52 -212 60 -196" stroke="url(#hb-gota)" strokeWidth="3.2" fill="none" />
        <path d="M-24 -262 C-22 -279 -12 -286 0 -286 C12 -286 22 -279 24 -262" stroke="#E8892A" strokeWidth="1.4" fill="none" strokeDasharray="2 3" />
      </g>
    </g>
  );
}
