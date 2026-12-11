/**
 * Original illustrated bride — an artistic representation (not a portrait).
 * Deep maroon lehenga with heavy gold borders, rose dupatta drawn over the head
 * as a translucent veil, passa, tikka, rani-haar and mehendi-adorned hands.
 */
import { useId } from "react";
import { paisleyPath } from "./ornaments";
import { petalRing, r2 } from "@/lib/svg";

export default function Bride({ className, style, ...rest }: React.SVGProps<SVGSVGElement>) {
  const u = useId().replace(/:/g, "");
  const id = (s: string) => `${s}${u}`;
  const url = (s: string) => `url(#${s}${u})`;

  const skirt = "M92 262 L148 262 C170 330 196 430 214 530 C160 546 80 546 26 530 C44 430 70 330 92 262Z";

  return (
    <svg viewBox="0 0 240 560" className={className} style={style} role="img" aria-label="दुल्हन का कलात्मक चित्र" {...rest}>
      <defs>
        <linearGradient id={id("lehenga")} x1="0" x2="1">
          <stop offset="0" stopColor="#3E1220" />
          <stop offset="0.3" stopColor="#7A2840" />
          <stop offset="0.55" stopColor="#8E3550" />
          <stop offset="1" stopColor="#3A101D" />
        </linearGradient>
        <linearGradient id={id("veil")} x1="0" x2="1">
          <stop offset="0" stopColor="#A85A6C" />
          <stop offset="0.45" stopColor="#E3A2AE" />
          <stop offset="1" stopColor="#9A4A5D" />
        </linearGradient>
        <linearGradient id={id("gold")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8C6A30" />
          <stop offset="0.35" stopColor="#F3DDA5" />
          <stop offset="0.6" stopColor="#C8A66A" />
          <stop offset="1" stopColor="#7A5A26" />
        </linearGradient>
        <radialGradient id={id("skin")} cx="45%" cy="40%" r="65%">
          <stop offset="0" stopColor="#E2B894" />
          <stop offset="1" stopColor="#B07F5C" />
        </radialGradient>
        <pattern id={id("zari")} width="16" height="18" patternUnits="userSpaceOnUse">
          <g fill="#E7C98A" opacity="0.7">
            <path d="M8 3 L10 7 L8 11 L6 7Z" />
            <circle cx="0" cy="14" r="1" />
            <circle cx="16" cy="14" r="1" />
          </g>
        </pattern>
        <pattern id={id("net")} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="0.9" fill="#F7D6A0" opacity="0.8" />
        </pattern>
        <clipPath id={id("skirtClip")}>
          <path d={skirt} />
        </clipPath>
        <radialGradient id={id("shadow")}>
          <stop offset="0" stopColor="#000" stopOpacity="0.45" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("sheen")} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#FFE9C2" stopOpacity="0.4" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="120" cy="540" rx="100" ry="12" fill={url("shadow")} />

      <g className="b-body">
        {/* back of dupatta, flowing behind */}
        <path
          className="b-veil-back"
          style={{ transformOrigin: "120px 60px" }}
          d="M76 100 C62 170 46 260 38 360 C34 420 36 470 40 500 L200 500 C204 470 206 420 202 360 C194 260 178 170 164 100Z"
          fill={url("veil")}
          opacity="0.55"
        />
        <path d="M76 100 C62 170 46 260 38 360 C34 420 36 470 40 500 M164 100 C178 170 194 260 202 360 C206 420 204 470 200 500" stroke="#C8A66A" strokeWidth="2" fill="none" opacity="0.7" />
        <path d="M40 500 C80 492 160 492 200 500" stroke={url("gold")} strokeWidth="5" fill="none" opacity="0.9" />

        {/* lehenga */}
        <g className="b-skirt" style={{ transformOrigin: "120px 262px" }}>
          <path d={skirt} fill={url("lehenga")} />
          <g clipPath={url("skirtClip")}>
            {/* kali panels */}
            <g stroke="#C8A66A" strokeWidth="1.1" opacity="0.7" fill="none">
              {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => (
                <path key={k} d={`M${120 + k * 6} 262 L${120 + k * 21} 540`} />
              ))}
            </g>
            <rect x="0" y="262" width="240" height="290" fill={url("zari")} />
            {/* heavy borders */}
            <rect x="0" y="420" width="240" height="14" fill={url("gold")} opacity="0.85" />
            <rect x="0" y="488" width="240" height="60" fill={url("gold")} />
            <rect x="0" y="492" width="240" height="1" fill="#7A5A26" />
            {Array.from({ length: 13 }).map((_, i) => (
              <path key={i} d={paisleyPath} transform={`translate(${22 + i * 16} 524) scale(0.3)`} fill="#7A2840" opacity="0.85" />
            ))}
            {Array.from({ length: 16 }).map((_, i) => (
              <circle key={i} cx={20 + i * 14} cy={427} r="2.4" fill="#7A2840" />
            ))}
            <rect className="b-sheen" x="-80" y="250" width="80" height="300" fill={url("sheen")} />
          </g>
        </g>

        {/* choli / kurti torso */}
        <path d="M100 150 L140 150 C156 160 162 178 160 206 C158 232 152 250 148 266 L92 266 C88 250 82 232 80 206 C78 178 84 160 100 150Z" fill={url("lehenga")} />
        <path d="M100 150 L140 150 C156 160 162 178 160 206 C158 232 152 250 148 266 L92 266 C88 250 82 232 80 206 C78 178 84 160 100 150Z" fill={url("zari")} />
        <rect x="90" y="256" width="60" height="9" fill={url("gold")} />

        {/* rani haar */}
        <g fill="none" stroke={url("gold")} strokeLinecap="round">
          <path d="M104 152 Q120 172 136 152" strokeWidth="4.5" />
          <path d="M100 156 Q120 192 140 156" strokeWidth="2.5" />
          <path d="M98 160 Q120 214 142 160" strokeWidth="2" />
        </g>
        <g fill="#8E2C43" stroke="#F3DDA5" strokeWidth="0.8">
          <circle cx="120" cy="168" r="3.2" />
          <circle cx="120" cy="183" r="2.4" />
          <path d="M120 188 L116 196 L120 204 L124 196Z" fill="#2E6B57" />
        </g>
        <g fill="#FFF6E2">
          {Array.from({ length: 11 }).map((_, k) => {
            const t = k / 10;
            return <circle key={k} cx={r2(98 + t * 44)} cy={r2(160 + Math.sin(t * Math.PI) * 54)} r="1.6" />;
          })}
        </g>

        {/* arms under the veil, hands meeting in front */}
        <path d="M84 166 C70 190 70 230 82 262 L98 272 C92 240 90 210 96 186Z" fill={url("lehenga")} />
        <path d="M156 166 C170 190 170 230 158 262 L142 272 C148 240 150 210 144 186Z" fill={url("lehenga")} />
        <g className="b-hands">
          {/* bangles */}
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <ellipse cx={100 + k * 2} cy={264 - k * 1.5} rx="3" ry="7.5" fill={k % 2 ? "#8E2C43" : url("gold")} />
              <ellipse cx={140 - k * 2} cy={264 - k * 1.5} rx="3" ry="7.5" fill={k % 2 ? "#8E2C43" : url("gold")} />
            </g>
          ))}
          <path d="M106 262 C112 276 128 280 134 262 C130 288 110 288 106 262Z" fill={url("skin")} />
          <path d="M108 262 C114 280 126 280 132 262" fill={url("skin")} />
          <g stroke="#8A3B1E" strokeWidth="0.7" fill="none" opacity="0.85">
            <path d="M112 268 q8 6 16 0" />
            <circle cx="120" cy="276" r="2.2" />
            <path d="M114 272 l2 -2 M126 272 l-2 -2" />
          </g>
        </g>

        {/* head + translucent veil */}
        <g className="b-head" style={{ transformOrigin: "120px 140px" }}>
          <rect x="111" y="126" width="18" height="24" fill={url("skin")} />
          <ellipse cx="120" cy="104" rx="21" ry="27" fill={url("skin")} />
          {/* tikka */}
          <path d="M120 66 L120 84" stroke={url("gold")} strokeWidth="1.2" />
          <g transform="translate(120 88)">
            <path d={petalRing(8, 2, 6, 3)} fill={url("gold")} />
            <circle r="2.6" fill="#8E2C43" />
            <path d="M0 4 L-2 9 L0 12 L2 9Z" fill="#FFF6E2" />
          </g>
          {/* nath glint */}
          <circle cx="114" cy="114" r="5" fill="none" stroke={url("gold")} strokeWidth="1.2" />
          <path d="M110 112 C100 108 96 98 98 88" stroke="#F3DDA5" strokeWidth="0.6" fill="none" />
          {/* passa (jhoomar) on the side */}
          <g transform="translate(92 76) rotate(-20)">
            {[0, 1, 2, 3, 4].map((k) => (
              <path key={k} d={`M0 0 L${-10 + k * 5} 20`} stroke={url("gold")} strokeWidth="1" />
            ))}
            <path d="M-12 20 Q0 28 12 20" stroke={url("gold")} strokeWidth="2.4" fill="none" />
            <path d="M-11 24 Q0 34 11 24" stroke={url("gold")} strokeWidth="1.6" fill="none" />
            {[-10, -5, 0, 5, 10].map((x) => (
              <circle key={x} cx={x} cy={30 - Math.abs(x) * 0.3} r="1.5" fill="#FFF6E2" />
            ))}
          </g>
          {/* veil over head and face */}
          <path
            className="b-veil-front"
            d="M120 40 C88 40 72 64 70 98 C66 150 58 230 50 304 C64 300 76 294 84 288 C82 240 86 190 100 152 C100 140 98 124 98 110 C98 90 106 84 120 84 C134 84 142 90 142 110 C142 124 140 140 140 152 C154 190 158 240 156 288 C164 294 176 300 190 304 C182 230 174 150 170 98 C168 64 152 40 120 40Z"
            fill={url("veil")}
          />
          <path
            d="M120 40 C88 40 72 64 70 98 C66 150 58 230 50 304 C64 300 76 294 84 288 C82 240 86 190 100 152 C100 140 98 124 98 110 C98 90 106 84 120 84 C134 84 142 90 142 110 C142 124 140 140 140 152 C154 190 158 240 156 288 C164 294 176 300 190 304 C182 230 174 150 170 98 C168 64 152 40 120 40Z"
            fill={url("net")}
          />
          {/* sheer ghoonghat over the face */}
          <path d="M98 84 C100 80 140 80 142 84 C146 110 144 132 140 140 C132 146 108 146 100 140 C96 130 94 110 98 84Z" fill="#E3A2AE" opacity="0.5" />
          <path d="M98 84 C100 80 140 80 142 84 C146 110 144 132 140 140 C132 146 108 146 100 140 C96 130 94 110 98 84Z" fill={url("net")} opacity="0.8" />
          {/* gold border on veil edge */}
          <path d="M50 304 C58 230 66 150 70 98 C72 64 88 40 120 40 C152 40 168 64 170 98 C174 150 182 230 190 304" stroke={url("gold")} strokeWidth="3.5" fill="none" />
          <path d="M50 304 C64 300 76 294 84 288 M190 304 C176 300 164 294 156 288" stroke={url("gold")} strokeWidth="3" fill="none" />
          <path d="M84 288 C82 240 86 190 100 152 C98 124 96 92 120 84 C144 92 142 124 140 152 C154 190 158 240 156 288" stroke={url("gold")} strokeWidth="2" fill="none" opacity="0.9" />
          <path d="M100 140 C110 147 130 147 140 140" stroke={url("gold")} strokeWidth="1.4" fill="none" />
        </g>
      </g>
    </svg>
  );
}
