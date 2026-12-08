import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  visible: boolean;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ visible }) => {
  const [shouldRender, setShouldRender] = useState(visible);

  useEffect(() => {
    if (visible) {
      setShouldRender(true);
      return;
    }
    const timer = window.setTimeout(() => setShouldRender(false), 320);
    return () => window.clearTimeout(timer);
  }, [visible]);

  if (!shouldRender) {
    return null;
  }

  return (
    <div
      dir="rtl"
      role="status"
      aria-live="polite"
      aria-label="در حال بارگذاری دفتر حساب طلافروشی نسخه ۲"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#ffffff_0%,#fff7ed_58%,#ffedd5_100%)] px-6 text-center transition-all duration-300 ease-out select-none ${
        visible
          ? 'opacity-100 scale-100 pointer-events-auto'
          : 'opacity-0 scale-[1.02] pointer-events-none'
      }`}
    >
      {/* Warm orange ambient aura expanding behind the 3D white emblem */}
      <div
        aria-hidden="true"
        className="gl-aura-bloom pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 rounded-full bg-orange-400/25 blur-3xl"
      />

      {/* 3D Perspective Stage */}
      <div className="gl-logo-stage relative flex flex-col items-center">
        <div className="gl-logo-3d-wrap relative">
          {/* Soft 3D ground shadow reacting to levitation */}
          <div
            aria-hidden="true"
            className="gl-logo-floor-shadow pointer-events-none absolute -bottom-5 left-1/2 h-7 w-36 -translate-x-1/2 rounded-full bg-orange-900/20 blur-xl sm:w-44"
          />

          {/* 3D Glossy White Card with Orange Rim */}
          <div className="gl-logo-card-3d relative overflow-hidden rounded-[38px] p-[2.5px] bg-gradient-to-br from-[#ffb347]/90 via-[#f97316]/45 to-[#c2410c]/20 shadow-[0_24px_60px_rgba(234,88,12,0.22),0_10px_24px_rgba(15,23,42,0.1)]">
            <div className="relative overflow-hidden rounded-[35.5px] bg-gradient-to-br from-white via-[#fffcf8] to-[#fff4e8] p-4 sm:p-5">
              {/* Top-left subtle glass specular highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -left-12 h-32 w-32 rounded-full bg-white/90 blur-xl"
              />

              <svg
                viewBox="0 0 120 120"
                className="gl-svg-3d-depth h-40 w-40 overflow-visible sm:h-48 sm:w-48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="glBgWhite" x1="8" y1="8" x2="112" y2="112" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="72%" stopColor="#fffaf4" />
                    <stop offset="100%" stopColor="#ffefe0" />
                  </linearGradient>
                  <linearGradient id="glOrangeLight" x1="18" y1="12" x2="102" y2="108" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ffb347" />
                    <stop offset="50%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#ea580c" />
                  </linearGradient>
                  <linearGradient id="glOrangeRich" x1="20" y1="20" x2="96" y2="102" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#fb923c" />
                    <stop offset="55%" stopColor="#ea580c" />
                    <stop offset="100%" stopColor="#c2410c" />
                  </linearGradient>
                  <linearGradient id="glGemTop" x1="66" y1="62" x2="100" y2="78" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ffd180" />
                    <stop offset="100%" stopColor="#fb923c" />
                  </linearGradient>
                  <linearGradient id="glGemBot" x1="68" y1="74" x2="96" y2="104" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#9a3412" />
                  </linearGradient>
                  <filter id="glOrangeShadow" x="-12%" y="-12%" width="128%" height="132%">
                    <feDropShadow dx="0" dy="3" stdDeviation="2.4" floodColor="#c2410c" floodOpacity="0.24" />
                  </filter>
                </defs>

                {/* Crisp white inner emblem frame with orange border */}
                <g className="gl-anim-frame">
                  <rect
                    x="4"
                    y="4"
                    width="112"
                    height="112"
                    rx="24"
                    fill="url(#glBgWhite)"
                    stroke="url(#glOrangeLight)"
                    strokeOpacity="0.34"
                    strokeWidth="1.6"
                  />
                </g>

                <g filter="url(#glOrangeShadow)">
                  {/* Left balance pan */}
                  <g className="gl-anim-pan-l">
                    <path
                      d="M27.5 32.5L19.5 55.5M27.5 32.5L35.5 55.5"
                      stroke="url(#glOrangeLight)"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M17.5 55.5H37.5C37.5 62.2 33 66.2 27.5 66.2C22 66.2 17.5 62.2 17.5 55.5Z"
                      fill="url(#glOrangeRich)"
                    />
                  </g>

                  {/* Right balance pan */}
                  <g className="gl-anim-pan-r">
                    <path
                      d="M92.5 32.5L84.5 55.5M92.5 32.5L100.5 55.5"
                      stroke="url(#glOrangeLight)"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M82.5 55.5H102.5C102.5 62.2 98 66.2 92.5 66.2C87 66.2 82.5 62.2 82.5 55.5Z"
                      fill="url(#glOrangeRich)"
                    />
                  </g>

                  {/* Balance top beam & center pivot */}
                  <g className="gl-anim-beam">
                    <path
                      d="M60 19V24M60 33V41"
                      stroke="url(#glOrangeLight)"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M24.5 30.5H95.5"
                      stroke="url(#glOrangeLight)"
                      strokeWidth="4.6"
                      strokeLinecap="round"
                    />
                    <circle cx="60" cy="30.5" r="6" fill="url(#glOrangeLight)" />
                    <circle cx="60" cy="30.5" r="2.5" fill="#ffffff" />
                  </g>

                  {/* Center-left Ledger Book body & folded spine */}
                  <g className="gl-anim-book">
                    <path
                      d="M41.5 44C36.8 44 33 47.8 33 52.5V88.5C33 93.2 36.8 97 41.5 97H74.5V93H42.5C39.8 93 37.8 91 37.8 88.5C37.8 86 39.8 84 42.5 84H74.5V44H41.5Z"
                      fill="url(#glOrangeRich)"
                    />
                    <path
                      d="M42.5 44V84H37.8V52.5C37.8 47.8 39.8 44 42.5 44Z"
                      fill="#7c2d12"
                      opacity="0.22"
                    />
                    <rect x="44" y="47" width="27" height="33" rx="2.5" fill="url(#glOrangeLight)" />
                    <rect x="47.5" y="51.5" width="14" height="3.2" rx="1.6" fill="#ffffff" />
                    <path d="M40.5 88.5H73" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
                  </g>

                  {/* Ascending ledger chart bars */}
                  <rect
                    className="gl-anim-bar-1"
                    x="47.5"
                    y="67"
                    width="4.8"
                    height="13"
                    rx="1.2"
                    fill="#ffffff"
                  />
                  <rect
                    className="gl-anim-bar-2"
                    x="55"
                    y="61"
                    width="4.8"
                    height="19"
                    rx="1.2"
                    fill="#ffffff"
                  />
                  <rect
                    className="gl-anim-bar-3"
                    x="62.5"
                    y="54.5"
                    width="4.8"
                    height="25.5"
                    rx="1.2"
                    fill="#ffffff"
                  />

                  {/* Faceted Orange 3D Diamond overlapping bottom-right */}
                  <g className="gl-anim-diamond">
                    <polygon
                      points="69,66 95,66 105,78 82,104 59,78"
                      fill="#ffffff"
                    />
                    <polygon points="71,69 93,69 101,78 63,78" fill="url(#glGemTop)" />
                    <polygon points="71,69 82,78 63,78" fill="#ffe0b2" opacity="0.92" />
                    <polygon points="82,69 93,69 82,78" fill="#fb923c" />
                    <polygon points="63,78 101,78 82,101" fill="url(#glGemBot)" />
                    <polygon points="73,78 91,78 82,101" fill="#fb923c" opacity="0.72" />
                    <polygon points="82,78 101,78 82,101" fill="#9a3412" opacity="0.58" />
                  </g>
                </g>
              </svg>

              {/* Diagonal glass sheen sweep right as 3D logo locks in */}
              <div
                aria-hidden="true"
                className="gl-logo-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/85 to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Brand title, v2.0 badge & subtitle */}
        <div className="gl-splash-title mt-8 flex items-center justify-center gap-2.5">
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-[28px] text-balance">
            دفتر حساب طلافروشی
          </h1>
          <span className="inline-flex items-center rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-2.5 py-0.5 text-xs font-bold text-white shadow-sm shadow-orange-500/30">
            نسخه ۲
          </span>
        </div>
        <p className="gl-splash-sub mt-2.5 text-xs font-medium text-slate-600 sm:text-sm">
          حسابداری دقیق طلا، سکه، نقره، چک و صورتحساب
        </p>
      </div>
    </div>
  );
};
