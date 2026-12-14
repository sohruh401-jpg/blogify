function Leaf({ d, fill }) {
  return <path d={d} fill={fill} />;
}

function HeroIllustration() {
  return (
    <svg
      className="hero-svg"
      viewBox="0 0 480 300"
      role="img"
      aria-label="Two people sharing blog posts"
    >
      <defs>
        <linearGradient id="pg" x1="0" x2="1">
          <stop offset="0" stopColor="#6d5ce7" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
        <filter id="sh" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#4338ca" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* mini website */}
      <g filter="url(#sh)">
        <rect x="80" y="18" width="320" height="200" rx="10" fill="#ffffff" />
      </g>
      <rect x="80" y="18" width="320" height="200" rx="10" fill="none" stroke="#ece9fb" />
      <g fontFamily="Inter, sans-serif">
        <path d="M94 33h7v7h-7z" fill="none" stroke="#6d5ce7" strokeWidth="1.4" />
        <text x="104" y="40" fontSize="8" fontWeight="700" fill="#4f46e5">Blogify</text>
        {[170, 200, 230, 262, 296].map((x) => (
          <rect key={x} x={x} y="34" width="20" height="4" rx="2" fill="#d9d6f5" />
        ))}
        <rect x="335" y="30" width="34" height="11" rx="3" fill="#6d5ce7" />
        <rect x="80" y="50" width="320" height="1" fill="#f0eefc" />
        <text x="240" y="82" fontSize="15" fontWeight="700" fill="#1f2937" textAnchor="middle">
          Share Your
        </text>
        <text x="240" y="101" fontSize="15" fontWeight="700" fill="#1f2937" textAnchor="middle">
          Story
        </text>
        <rect x="190" y="112" width="100" height="4" rx="2" fill="#dedcf0" />
        <rect x="200" y="121" width="80" height="4" rx="2" fill="#dedcf0" />
        <rect x="216" y="134" width="48" height="13" rx="3" fill="url(#pg)" />
        <rect x="226" y="139" width="28" height="3" rx="1.5" fill="#fff" />
      </g>

      {/* floating shapes */}
      <circle cx="62" cy="70" r="7" fill="#6d5ce7" opacity="0.85" />
      <circle cx="104" cy="160" r="2.5" fill="#1f2937" />
      <circle cx="352" cy="128" r="2.5" fill="#1f2937" />
      <path d="M418 48l26 10-12 4-4 12z" fill="#312e81" />
      <path d="M418 48l14 14-4 12z" fill="#4f46e5" />
      <rect x="372" y="76" width="18" height="14" rx="2" fill="#eef0f6" stroke="#cfd3e3" transform="rotate(-12 381 83)" />
      <circle cx="430" cy="134" r="6" fill="#8b5cf6" opacity="0.7" />

      {/* left leaves */}
      <Leaf d="M70 268c-6-40 8-74 34-92 6 34-8 70-34 92z" fill="#6d5ce7" />
      <Leaf d="M86 268c18-30 44-44 72-44-14 26-40 42-72 44z" fill="#8b80f0" />
      <Leaf d="M60 268c-24-24-30-52-22-78 22 20 28 50 22 78z" fill="#a5a0f5" />
      <Leaf d="M120 268c4-26 20-44 40-52 0 24-16 42-40 52z" fill="#4f46e5" />

      {/* right leaves */}
      <Leaf d="M420 268c8-40-4-76-30-96-8 34 4 72 30 96z" fill="#6d5ce7" />
      <Leaf d="M404 268c-16-30-42-46-70-48 12 28 38 44 70 48z" fill="#8b80f0" />
      <Leaf d="M432 268c24-22 32-50 26-76-22 18-30 48-26 76z" fill="#a5a0f5" />

      {/* ground */}
      <rect x="40" y="267" width="400" height="2" rx="1" fill="#2e2a5c" />

      {/* woman */}
      <g transform="translate(-40 0)">
        <path d="M168 196l-6 70h8l8-52z" fill="#312e81" />
        <path d="M186 196l4 70h-8l-6-54z" fill="#3730a3" />
        <path d="M158 266h14v4h-16zM180 266h14v4h-14z" fill="#1f2937" />
        <path d="M162 150c0-8 6-12 14-12h4c8 0 12 6 12 14l-2 46h-30z" fill="#f59e0b" />
        <path d="M188 152l18-22 5 4-17 26z" fill="#f59e0b" />
        <circle cx="209" cy="130" r="4" fill="#f4c7a1" />
        <g transform="rotate(-8 214 112)">
          <rect x="196" y="92" width="30" height="38" rx="2" fill="#ffffff" stroke="#d6d3f0" />
          <rect x="201" y="99" width="20" height="3" fill="#6d5ce7" />
          <rect x="201" y="106" width="16" height="2" fill="#c7c4e6" />
          <rect x="201" y="111" width="18" height="2" fill="#c7c4e6" />
          <rect x="201" y="116" width="12" height="2" fill="#c7c4e6" />
        </g>
        <path d="M166 156l-12 26 5 3 12-22z" fill="#f59e0b" />
        <circle cx="157" cy="184" r="4" fill="#f4c7a1" />
        <rect x="171" y="128" width="8" height="12" fill="#f4c7a1" />
        <circle cx="175" cy="120" r="12" fill="#f4c7a1" />
        <path d="M163 118c0-10 6-15 13-15s13 5 13 13c-6-4-14-5-26 2z" fill="#2d2350" />
        <path d="M164 116c-6 8-6 22-2 30 4-8 4-18 2-30z" fill="#2d2350" />
      </g>

      {/* man */}
      <g transform="translate(46 0)">
        <path d="M298 198l-4 68h8l6-50z" fill="#312e81" />
        <path d="M314 198l6 68h-8l-6-52z" fill="#3730a3" />
        <path d="M290 266h14v4h-16zM310 266h14v4h-14z" fill="#1f2937" />
        <path d="M292 150c0-8 6-12 14-12h6c8 0 12 6 12 14l-4 48h-28z" fill="#fb923c" />
        <path d="M294 156l-16 18 4 4 16-14z" fill="#fb923c" />
        <g transform="rotate(6 270 168)">
          <rect x="256" y="148" width="28" height="36" rx="2" fill="#ffffff" stroke="#d6d3f0" />
          <rect x="261" y="155" width="18" height="3" fill="#6d5ce7" />
          <rect x="261" y="162" width="14" height="2" fill="#c7c4e6" />
          <rect x="261" y="167" width="16" height="2" fill="#c7c4e6" />
          <rect x="261" y="172" width="10" height="2" fill="#c7c4e6" />
        </g>
        <circle cx="281" cy="176" r="4" fill="#e9b48e" />
        <rect x="303" y="128" width="8" height="12" fill="#e9b48e" />
        <circle cx="307" cy="120" r="12" fill="#e9b48e" />
        <path d="M295 118c0-10 6-14 12-14 8 0 13 5 13 12-4-3-8-3-12-2-4 1-8 2-13 4z" fill="#1f2937" />
        <path d="M298 126c2 6 6 9 9 9s7-3 9-9c-2 8-6 12-9 12s-7-4-9-12z" fill="#1f2937" />
      </g>
    </svg>
  );
}

export default HeroIllustration;
