/* =====================  LOGO & PACKSHOT  ===================== */
function Logo({ light = false, size = 44 }) {
  return (
    <div className="flex items-center gap-2">
      <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Om Shanti Om emblem">
        <polygon points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30" fill="#E53935" />
        <polygon points="31,11 69,11 89,31 89,69 69,89 31,89 11,69 11,31" fill="none" stroke="#fff" strokeWidth="2" />
        <text x="50" y="56" textAnchor="middle" fontSize="30" fontWeight="700" fill="#fff">ॐ</text>
        <text x="50" y="76" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff" letterSpacing="1">OSO</text>
      </svg>
      <div className="leading-tight text-left">
        <div className={`font-bold tracking-wider text-lg ${light ? "text-white" : "text-charcoal"}`}>OM SHANTI OM</div>
        <div className="text-[10px] tracking-[0.2em] text-brand font-semibold">PURE • FRESH • TRUSTED</div>
      </div>
    </div>
  );
}

function PackShot({ product, sizeLabel, className = "" }) {
  const { cat, color, name, id } = product;
  const label = sizeLabel || product.sizes[1].label;
  const words = name.split(" ");
  const line1 = words.slice(0, Math.ceil(words.length / 2)).join(" ");
  const line2 = words.slice(Math.ceil(words.length / 2)).join(" ");
  const gid = `g-${id}`;
  const label$ = (y) => (
    <g>
      <rect x="62" y={y} width="76" height="86" rx="6" fill="#fff" opacity="0.95" />
      <text x="100" y={y + 16} textAnchor="middle" fontSize="8" fontWeight="700" fill="#E53935" letterSpacing="1">OM SHANTI OM</text>
      <text x="100" y={y + 38} textAnchor="middle" fontSize={line1.length > 9 ? 11 : 13} fontWeight="700" fill="#2B2B2B">{line1}</text>
      {line2 && <text x="100" y={y + 54} textAnchor="middle" fontSize={line2.length > 9 ? 11 : 13} fontWeight="700" fill="#2B2B2B">{line2}</text>}
      <rect x="80" y={y + 62} width="40" height="15" rx="7" fill={color} />
      <text x="100" y={y + 73} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">{label.length > 8 ? label.replace(" Bulk", "").replace(" Litre", "L").replace(" Jar", "").replace(" Tin", "") : label}</text>
    </g>
  );
  return (
    <div className={`w-full aspect-square bg-[#F7F7F7] flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full" role="img" aria-label={`${name} packaging`}>
        <defs>
          <linearGradient id={gid} x1="0" x2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.85" />
            <stop offset="0.5" stopColor={color} />
            <stop offset="1" stopColor={color} stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <ellipse cx="100" cy="184" rx="58" ry="7" fill="#000" opacity="0.1" />
        {cat === "masala" && (
          <g>
            <path d="M48 22 H152 L158 40 L152 176 Q100 186 48 176 L42 40 Z" fill={`url(#${gid})`} />
            <path d="M44 28 H156 M44 34 H156" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" />
            <rect x="52" y="48" width="96" height="14" rx="3" fill="#E53935" />
            <text x="100" y="58.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff" letterSpacing="1.5">PURE SPICES</text>
            {label$(72)}
            <circle cx="62" cy="168" r="6" fill="#fff" /><rect x="60" y="166" width="4" height="4" fill="#2E7D32" />
          </g>
        )}
        {cat === "aata" && (
          <g>
            <path d="M40 24 L160 24 L166 176 L34 176 Z" fill={`url(#${gid})`} />
            <path d="M40 24 L160 24 L158 38 L42 38 Z" fill="#000" opacity="0.15" />
            <path d="M44 31 H156" stroke="#fff" strokeDasharray="3 3" strokeOpacity="0.6" />
            <rect x="46" y="46" width="108" height="12" rx="3" fill="#E53935" />
            <text x="100" y="55" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#fff" letterSpacing="1.2">{id === "besan" || id === "sattu" ? "FINE & PURE" : "CHAKKI FRESH"}</text>
            {label$(66)}
            <circle cx="60" cy="164" r="6" fill="#fff" /><rect x="58" y="162" width="4" height="4" fill="#2E7D32" />
          </g>
        )}
        {cat === "oil" && (
          <g>
            <rect x="84" y="10" width="32" height="16" rx="3" fill="#E53935" />
            <path d="M86 26 H114 V44 Q150 56 150 84 V170 Q150 180 140 180 H60 Q50 180 50 170 V84 Q50 56 86 44 Z" fill={`url(#${gid})`} />
            <ellipse cx="72" cy="100" rx="5" ry="40" fill="#fff" opacity="0.25" />
            {label$(74)}
            <rect x="56" y="62" width="88" height="10" rx="2" fill="#E53935" />
            <text x="100" y="69.5" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#fff" letterSpacing="1.2">100% PURE OIL</text>
            <circle cx="62" cy="168" r="6" fill="#fff" /><rect x="60" y="166" width="4" height="4" fill="#2E7D32" />
          </g>
        )}
      </svg>
    </div>
  );
}

