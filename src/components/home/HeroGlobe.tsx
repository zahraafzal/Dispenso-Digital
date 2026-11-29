const hudCard =
  "absolute z-20 rounded-2xl border border-white border-b-[3px] border-b-royal bg-white/90 px-3.5 py-2.5 shadow-[0_14px_28px_-8px_rgba(15,76,156,0.22)] outline outline-1 outline-royal/15 backdrop-blur-md";

export default function HeroGlobe() {
  return (
    <div
      className="relative mx-auto flex h-[320px] w-full max-w-[360px] select-none items-center justify-center sm:h-[380px] sm:max-w-[440px]"
      aria-hidden="true"
    >
      <div className="absolute bottom-2 h-8 w-56 rounded-full bg-slate-900/25 blur-xl" />
      <div className="absolute bottom-5 h-12 w-48 rounded-full bg-ocean/40 blur-2xl" />

      <div className={`left-0 top-5 sm:left-1 ${hudCard}`}>
        <div className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
          Growth Velocity
        </div>
        <svg viewBox="0 0 60 22" className="my-1 h-5 w-14">
          {[6, 10, 8, 14, 18].map((h, i) => (
            <rect
              key={i}
              x={i * 12}
              y={22 - h}
              width={8}
              height={h}
              rx={1.5}
              fill={i === 4 ? "#0F4C9C" : "#1466B5"}
              opacity={i === 4 ? 1 : 0.55}
            />
          ))}
        </svg>
        <div className="text-[9px] font-semibold text-ocean">Digital Reach</div>
      </div>

      <div className={`right-0 top-6 sm:right-1 ${hudCard}`}>
        <div className="mb-1 flex items-center justify-between gap-3">
          <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
            Performance
          </span>
          <span className="h-2 w-2 rounded-full bg-ocean" />
        </div>
        <svg viewBox="0 0 84 26" className="h-6 w-20 overflow-visible">
          <polyline
            fill="none"
            stroke="#0F4C9C"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points="2,22 20,16 38,19 56,9 82,3"
          />
          <circle cx="82" cy="3" r="3.2" fill="#1B75C8" />
        </svg>
      </div>

      {/* Bottom-left: code snippet */}
      <div className="absolute bottom-8 left-0 z-20 rounded-2xl border border-white/25 border-b-[3px] border-b-[#1B75C8] bg-[#0C2D5E]/95 px-3.5 py-2.5 text-slate-100 shadow-[0_16px_32px_-8px_rgba(15,76,156,0.42)] backdrop-blur-md sm:left-2">
        <div className="mb-1.5 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-sky-300" />
          <span className="h-2 w-2 rounded-full bg-blue-300" />
          <span className="h-2 w-2 rounded-full bg-cyan-300" />
          <span className="ml-1 font-mono text-[9px] text-sky-200/80">
            architect.tsx
          </span>
        </div>
        <div className="space-y-0.5 font-mono text-[10px] leading-tight">
          <div>
            <span className="text-sky-300">const</span> brand ={" "}
            <span className="text-cyan-200">"Dispenso"</span>;
          </div>
          <div className="text-slate-200">scaleExperience(brand);</div>
        </div>
      </div>

      <div className={`bottom-9 right-1 sm:right-3 ${hudCard}`}>
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-ocean border-t-royal text-[9px] font-bold text-royal">
            360°
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-900">
              Brand Strategy
            </div>
            <div className="text-[9px] font-medium text-slate-500">
              Global Architecture
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="relative flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border-2 border-white/95 bg-gradient-to-br from-white/95 via-sky-100/75 to-royal/80 shadow-[0_28px_55px_rgba(15,76,156,0.34),0_8px_16px_rgba(0,0,0,0.18),inset_0_0_32px_rgba(255,255,255,0.95)] sm:h-60 sm:w-60">
          <div className="pointer-events-none absolute -left-6 -top-6 h-32 w-32 rounded-full bg-white/75 blur-md" />
          <svg viewBox="0 0 220 220" className="h-full w-full opacity-90">
            <defs>
              <radialGradient id="globeCore" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                <stop offset="55%" stopColor="#BFDBFE" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#0F4C9C" stopOpacity="0.85" />
              </radialGradient>
            </defs>
            <circle cx="110" cy="110" r="106" fill="url(#globeCore)" />
            <ellipse
              cx="110"
              cy="110"
              rx="92"
              ry="38"
              fill="none"
              stroke="#1466B5"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
            <ellipse
              cx="110"
              cy="110"
              rx="92"
              ry="72"
              fill="none"
              stroke="#0F4C9C"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <ellipse
              cx="110"
              cy="110"
              rx="44"
              ry="96"
              fill="none"
              stroke="#1466B5"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            <ellipse
              cx="110"
              cy="110"
              rx="76"
              ry="96"
              fill="none"
              stroke="#0F4C9C"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <path
              d="M65 72 Q 95 55, 128 68 T 165 92 Q 145 125, 118 122 T 72 104 Z"
              fill="#0F4C9C"
              fillOpacity="0.32"
              stroke="#1466B5"
              strokeWidth="1.3"
            />
            <path
              d="M84 135 Q 112 128, 146 144 Q 134 174, 102 172 Q 80 162, 84 135 Z"
              fill="#0F4C9C"
              fillOpacity="0.3"
              stroke="#1466B5"
              strokeWidth="1.3"
            />
            <line
              x1="78"
              y1="88"
              x2="132"
              y2="76"
              stroke="#93C5FD"
              strokeWidth="1.6"
            />
            <line
              x1="132"
              y1="76"
              x2="122"
              y2="146"
              stroke="#93C5FD"
              strokeWidth="1.6"
            />
            <line
              x1="78"
              y1="88"
              x2="122"
              y2="146"
              stroke="#1466B5"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <circle
              cx="78"
              cy="88"
              r="4"
              fill="#EFF6FF"
              stroke="#0F4C9C"
              strokeWidth="2"
            />
            <circle
              cx="132"
              cy="76"
              r="4.5"
              fill="#EFF6FF"
              stroke="#0F4C9C"
              strokeWidth="2"
            />
            <circle
              cx="122"
              cy="146"
              r="4"
              fill="#EFF6FF"
              stroke="#0F4C9C"
              strokeWidth="2"
            />
          </svg>
        </div>
        <div className="-mt-1.5 h-2.5 w-24 rounded-full border border-white/60 bg-gradient-to-r from-royal via-[#60A5FA] to-royal shadow-md" />
        <div className="h-4 w-36 rounded-full border-t border-white/80 bg-gradient-to-b from-[#2580D8] via-ocean to-[#0A356E] shadow-[0_10px_20px_rgba(15,76,156,0.35)]" />
      </div>
    </div>
  );
}
