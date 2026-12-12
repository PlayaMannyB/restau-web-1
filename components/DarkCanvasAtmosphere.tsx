"use client";

export default function DarkCanvasAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
    >
      {/* 1. Ambient atmospheric radial glows bridging Hero and Kitchen Menu */}
      <div
        className="absolute -top-32 right-[-10%] w-[760px] h-[760px] rounded-full blur-3xl opacity-70"
        style={{
          background:
            "radial-gradient(circle, rgba(242, 161, 56, 0.14) 0%, rgba(184, 98, 11, 0.05) 45%, transparent 72%)",
        }}
      />
      <div
        className="absolute top-[22%] left-[-12%] w-[680px] h-[680px] rounded-full blur-3xl opacity-75"
        style={{
          background:
            "radial-gradient(circle, rgba(21, 122, 110, 0.16) 0%, rgba(21, 122, 110, 0.04) 50%, transparent 74%)",
        }}
      />
      <div
        className="absolute top-[42%] right-[-8%] w-[640px] h-[640px] rounded-full blur-3xl opacity-65"
        style={{
          background:
            "radial-gradient(circle, rgba(242, 161, 56, 0.10) 0%, rgba(19, 26, 38, 0) 70%)",
        }}
      />
      <div
        className="absolute bottom-[10%] left-[8%] w-[720px] h-[540px] rounded-full blur-3xl opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(21, 122, 110, 0.12) 0%, transparent 70%)",
        }}
      />

      {/* 2. Subtle fine dot-matrix stone texture across the entire dark canvas */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.22) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* 3. Subtle full-screen architectural framing lines */}
      <div className="hidden xl:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1440px] border-x border-white/[0.04]" />

      {/* 4. Hero right-side concentric ceramic & culinary compass rings */}
      <svg
        viewBox="0 0 700 700"
        fill="none"
        className="absolute -top-10 -right-24 md:right-[-40px] xl:right-[2%] w-[520px] md:w-[680px] xl:w-[760px] h-auto opacity-80"
      >
        <circle
          cx="350"
          cy="350"
          r="310"
          stroke="rgba(242, 161, 56, 0.11)"
          strokeWidth="1"
          strokeDasharray="4 10"
        />
        <circle
          cx="350"
          cy="350"
          r="258"
          stroke="rgba(255, 255, 255, 0.06)"
          strokeWidth="1"
        />
        <circle
          cx="350"
          cy="350"
          r="204"
          stroke="rgba(21, 122, 110, 0.14)"
          strokeWidth="1"
        />
        <path
          d="M350 24V52M350 648V676M24 350H52M648 350H676"
          stroke="rgba(242, 161, 56, 0.22)"
          strokeWidth="1.2"
        />
      </svg>

      {/* 5. Tropical pandan & calamansi botanical sprig spanning the Hero-to-Menu left margin */}
      <svg
        viewBox="0 0 420 560"
        fill="none"
        className="hidden md:block absolute top-[460px] xl:top-[520px] -left-16 xl:left-0 w-[300px] xl:w-[380px] h-auto opacity-90"
      >
        <path
          d="M-20 490C70 420 140 310 175 130"
          stroke="rgba(242, 161, 56, 0.14)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M118 320C70 280 55 215 95 165C142 205 152 268 118 320Z"
          stroke="rgba(255, 255, 255, 0.07)"
          strokeWidth="1.2"
        />
        <path
          d="M150 245C195 215 245 230 270 278C215 292 170 280 150 245Z"
          stroke="rgba(21, 122, 110, 0.24)"
          strokeWidth="1.2"
        />
        <path
          d="M84 388C35 372 8 328 24 275C76 298 100 342 84 388Z"
          stroke="rgba(242, 161, 56, 0.12)"
          strokeWidth="1.2"
        />
        <path
          d="M168 165C148 115 168 62 214 34C226 88 210 135 168 165Z"
          stroke="rgba(255, 255, 255, 0.06)"
          strokeWidth="1.2"
        />
        {/* Delicate calamansi blossom & spice star */}
        <circle
          cx="290"
          cy="145"
          r="22"
          stroke="rgba(242, 161, 56, 0.14)"
          strokeWidth="1"
          strokeDasharray="2 5"
        />
        <circle
          cx="290"
          cy="145"
          r="4"
          fill="rgba(242, 161, 56, 0.18)"
        />
      </svg>

      {/* 6. Sweeping organic contour lines tying Hero and Kitchen Menu together */}
      <svg
        viewBox="0 0 1440 320"
        fill="none"
        preserveAspectRatio="none"
        className="absolute top-[640px] xl:top-[690px] left-0 w-full h-[260px] opacity-90"
      >
        <path
          d="M0 160C280 80 540 240 860 150C1120 78 1300 135 1440 190"
          stroke="rgba(242, 161, 56, 0.10)"
          strokeWidth="1.2"
        />
        <path
          d="M0 205C340 125 600 265 920 180C1160 116 1320 175 1440 220"
          stroke="rgba(255, 255, 255, 0.045)"
          strokeWidth="1"
        />
      </svg>

      {/* 7. Lower-right botanical & stoneware motif framing the Menu section */}
      <svg
        viewBox="0 0 460 460"
        fill="none"
        className="hidden md:block absolute bottom-[12%] -right-24 xl:-right-12 w-[340px] xl:w-[440px] h-auto opacity-85"
      >
        <circle
          cx="250"
          cy="250"
          r="190"
          stroke="rgba(255, 255, 255, 0.045)"
          strokeWidth="1"
        />
        <circle
          cx="250"
          cy="250"
          r="142"
          stroke="rgba(242, 161, 56, 0.09)"
          strokeWidth="1"
          strokeDasharray="3 8"
        />
        <path
          d="M360 80C295 140 250 230 232 370"
          stroke="rgba(21, 122, 110, 0.20)"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M274 205C225 182 195 135 215 88C262 115 288 158 274 205Z"
          stroke="rgba(242, 161, 56, 0.11)"
          strokeWidth="1.1"
        />
        <path
          d="M250 280C295 256 348 268 378 310C325 326 278 315 250 280Z"
          stroke="rgba(255, 255, 255, 0.06)"
          strokeWidth="1.1"
        />
      </svg>

      {/* 8. Discreet vertical Manila coordinate accent on ultra-wide / full-screen monitors */}
      <div className="hidden 2xl:flex items-center gap-3 absolute top-[320px] left-7 origin-left -rotate-90 text-[10px] tracking-[0.28em] uppercase text-white/25 font-medium">
        <span>14.5547° N · 121.0244° E</span>
        <span className="w-8 h-px bg-orange-light/30" />
        <span>Manila Hearth</span>
      </div>
    </div>
  );
}
