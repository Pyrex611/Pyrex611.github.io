"use client";

import { useEffect, useRef } from "react";

export default function HeroAvatar() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    if (reduce.matches || coarse.matches) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const y = (event.clientY - (rect.top + rect.height * 0.42)) / (rect.height / 2);
        el.style.setProperty("--look-x", Math.max(-1, Math.min(1, x)).toFixed(2));
        el.style.setProperty("--look-y", Math.max(-1, Math.min(1, y)).toFixed(2));
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="avatar-look" ref={ref}>
      <svg
        className="avatar"
        viewBox="0 0 420 500"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Memoji-style animated avatar of Clifford waving"
      >
        <defs>
          <radialGradient id="m-skin" cx="38%" cy="28%" r="86%">
            <stop offset="0%" stopColor="#d9a174" />
            <stop offset="34%" stopColor="#c08458" />
            <stop offset="70%" stopColor="#a4653f" />
            <stop offset="100%" stopColor="#834c30" />
          </radialGradient>
          <radialGradient id="m-face-edge" cx="44%" cy="34%" r="72%">
            <stop offset="55%" stopColor="#4a2716" stopOpacity="0" />
            <stop offset="100%" stopColor="#4a2716" stopOpacity="0.38" />
          </radialGradient>
          <radialGradient id="m-sheen" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="m-blush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e07a58" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#e07a58" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="m-iris" cx="42%" cy="34%" r="72%">
            <stop offset="0%" stopColor="#b4763f" />
            <stop offset="48%" stopColor="#6b3d1c" />
            <stop offset="100%" stopColor="#2a1408" />
          </radialGradient>
          <linearGradient id="m-sclera" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dfe5ee" />
            <stop offset="35%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e4eaf3" />
          </linearGradient>
          <linearGradient id="m-hair" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2c3654" />
            <stop offset="45%" stopColor="#171e34" />
            <stop offset="100%" stopColor="#0a0e1c" />
          </linearGradient>
          <linearGradient id="m-mouth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6b2a1d" />
            <stop offset="100%" stopColor="#38120c" />
          </linearGradient>
          <linearGradient id="m-teeth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#dbe4ef" />
          </linearGradient>
          <radialGradient id="m-tongue" cx="50%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#e07870" />
            <stop offset="100%" stopColor="#b84a47" />
          </radialGradient>
          <linearGradient id="m-hood" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#63a1ff" />
            <stop offset="42%" stopColor="#3b7df2" />
            <stop offset="100%" stopColor="#1f50cc" />
          </linearGradient>
          <linearGradient id="m-hood-arm" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4a86f7" />
            <stop offset="100%" stopColor="#1d47b8" />
          </linearGradient>
          <linearGradient id="m-neck" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6b3c25" />
            <stop offset="45%" stopColor="#8a5434" />
            <stop offset="100%" stopColor="#a2663f" />
          </linearGradient>
          <linearGradient id="m-ear" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b9794f" />
            <stop offset="100%" stopColor="#82492e" />
          </linearGradient>
          <linearGradient id="m-hand" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d09569" />
            <stop offset="100%" stopColor="#9a5f3d" />
          </linearGradient>
          <linearGradient id="m-finger" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d59a6f" />
            <stop offset="100%" stopColor="#b9794f" />
          </linearGradient>
          <radialGradient id="m-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <clipPath id="m-head-clip">
            <path d="M210 62 C280 62 332 110 332 192 C332 238 326 270 304 298 C282 326 248 342 210 342 C172 342 138 326 116 298 C94 270 88 238 88 192 C88 110 140 62 210 62 Z" />
          </clipPath>
          <clipPath id="m-mouth-clip">
            <path d="M150 268 Q210 280 270 268 C262 324 158 324 150 268 Z" />
          </clipPath>
          <clipPath id="m-torso-clip">
            <path d="M84 498 C84 442 110 400 162 380 L258 380 C310 400 336 442 336 498 C320 501 304 502 290 502 L130 502 C116 502 100 501 84 498 Z" />
          </clipPath>
        </defs>

        <ellipse cx="210" cy="494" rx="122" ry="14" fill="url(#m-shadow)" />

        <g className="av-body">
          {/* neck */}
          <rect x="184" y="310" width="52" height="82" rx="24" fill="url(#m-neck)" />
          <ellipse cx="210" cy="330" rx="34" ry="13" fill="#3a1c10" opacity="0.5" />

          {/* torso */}
          <g clipPath="url(#m-torso-clip)">
            <path d="M84 498 C84 442 110 400 162 380 L258 380 C310 400 336 442 336 498 C320 501 304 502 290 502 L130 502 C116 502 100 501 84 498 Z" fill="url(#m-hood)" />
            <path d="M110 424 C124 401 146 388 172 382 C144 397 122 421 112 458 Z" fill="#ffffff" opacity="0.14" />
            <path d="M336 500 C332 450 308 408 266 386 C302 402 326 438 330 500 Z" fill="#0b1c4d" opacity="0.28" />
            <ellipse cx="210" cy="390" rx="96" ry="24" fill="#0f2559" opacity="0.35" />
            <path d="M92 474 C94 437 112 406 144 390" stroke="#bfdbfe" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.35" />
          </g>

          {/* hood collar */}
          <path d="M148 380 C176 414 244 414 272 380 L286 402 C250 440 170 440 134 402 Z" fill="#1d3a91" />
          <path d="M154 386 C180 414 240 414 266 386" stroke="#9dc2ff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.5" />

          {/* drawstrings */}
          <path d="M192 408 C190 422 188 434 187 446" stroke="#edf3ff" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M228 408 C230 422 232 434 233 446" stroke="#edf3ff" strokeWidth="5" strokeLinecap="round" fill="none" />
          <circle cx="187" cy="448" r="4.5" fill="#edf3ff" />
          <circle cx="233" cy="448" r="4.5" fill="#edf3ff" />

          {/* waving arm */}
          <g className="av-wave">
            <g transform="translate(10 0) rotate(12 326 414)">
              <ellipse cx="327" cy="414" rx="34" ry="30" fill="url(#m-hood-arm)" />
              <rect x="304" y="246" width="46" height="172" rx="23" fill="url(#m-hood-arm)" />
              <rect x="304" y="246" width="46" height="16" rx="8" fill="#1b44b4" opacity="0.85" />
              <g className="av-hand">
                <rect x="304" y="172" width="13" height="56" rx="6.5" fill="url(#m-finger)" />
                <rect x="319" y="160" width="13" height="66" rx="6.5" fill="url(#m-finger)" />
                <rect x="334" y="166" width="13" height="60" rx="6.5" fill="url(#m-finger)" />
                <rect x="348.5" y="178" width="12" height="50" rx="6" fill="url(#m-finger)" />
                <rect x="349" y="204" width="13" height="38" rx="6.5" fill="url(#m-finger)" transform="rotate(38 355 218)" />
                <ellipse cx="327" cy="211" rx="26" ry="29" fill="url(#m-hand)" />
                <path d="M311 224 Q327 234 343 224" stroke="#8a5233" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.35" />
              </g>
            </g>
          </g>
        </g>

        <g className="av-head">
          <g className="av-tilt">
            {/* ears */}
            <ellipse cx="92" cy="226" rx="18" ry="27" fill="url(#m-ear)" />
            <ellipse cx="97" cy="228" rx="8" ry="14" fill="#71402a" opacity="0.65" />
            <ellipse cx="86" cy="212" rx="4.5" ry="10" fill="#e9b487" opacity="0.35" />
            <ellipse cx="328" cy="226" rx="18" ry="27" fill="url(#m-ear)" />
            <ellipse cx="323" cy="228" rx="8" ry="14" fill="#71402a" opacity="0.65" />
            <ellipse cx="334" cy="212" rx="4.5" ry="10" fill="#e9b487" opacity="0.35" />

            {/* head */}
            <path
              d="M210 62 C280 62 332 110 332 192 C332 238 326 270 304 298 C282 326 248 342 210 342 C172 342 138 326 116 298 C94 270 88 238 88 192 C88 110 140 62 210 62 Z"
              fill="url(#m-skin)"
            />

            {/* soft 3D shading clipped to head */}
            <g clipPath="url(#m-head-clip)">
              <rect x="88" y="62" width="244" height="282" fill="url(#m-face-edge)" />
              <path
                d="M88 232 C92 198 104 172 124 156 C146 140 174 154 210 154 C246 154 274 140 296 156 C316 172 328 198 332 232 L332 140 L88 140 Z"
                fill="#6b3a22"
                opacity="0.25"
              />
              <ellipse cx="178" cy="148" rx="76" ry="52" fill="url(#m-sheen)" />
              <ellipse cx="128" cy="258" rx="34" ry="22" fill="url(#m-blush)" />
              <ellipse cx="292" cy="258" rx="34" ry="22" fill="url(#m-blush)" />
              <ellipse cx="148" cy="244" rx="20" ry="10" fill="#ffffff" opacity="0.1" />
              <ellipse cx="272" cy="244" rx="20" ry="10" fill="#ffffff" opacity="0.1" />
              <ellipse cx="210" cy="344" rx="88" ry="28" fill="#4a2716" opacity="0.18" />
            </g>

            {/* hair */}
            <path
              d="M210 48 C290 48 344 114 340 206 C339 220 335 230 331 232 C326 198 315 170 295 154 C275 138 248 152 210 152 C172 152 145 138 125 154 C105 170 94 198 89 232 C85 230 81 220 80 206 C76 114 130 48 210 48 Z"
              fill="url(#m-hair)"
            />
            <path d="M88 204 C86 216 89 228 96 236 C102 230 102 216 99 204 Z" fill="#111728" />
            <path d="M332 204 C334 216 331 228 324 236 C318 230 318 216 321 204 Z" fill="#111728" />
            <path d="M138 108 C168 78 232 72 274 98" stroke="#7387b3" strokeWidth="13" strokeLinecap="round" fill="none" opacity="0.45" />
            <path d="M176 88 C200 78 232 80 252 92" stroke="#a9bce0" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.45" />

            {/* brows */}
            <path d="M144 168 Q170 150 198 162" stroke="#2e1c18" strokeWidth="11" strokeLinecap="round" fill="none" opacity="0.92" />
            <path d="M222 162 Q250 150 276 168" stroke="#2e1c18" strokeWidth="11" strokeLinecap="round" fill="none" opacity="0.92" />

            {/* eyes */}
            <g className="av-eyes">
              <ellipse cx="168" cy="208" rx="29" ry="33" fill="url(#m-sclera)" />
              <ellipse cx="252" cy="208" rx="29" ry="33" fill="url(#m-sclera)" />
              <g className="av-pupils">
                <circle cx="168" cy="211" r="21" fill="url(#m-iris)" />
                <circle cx="252" cy="211" r="21" fill="url(#m-iris)" />
                <circle cx="168" cy="211" r="12" fill="#0d0704" />
                <circle cx="252" cy="211" r="12" fill="#0d0704" />
                <circle cx="160.5" cy="201" r="8" fill="#ffffff" />
                <circle cx="244.5" cy="201" r="8" fill="#ffffff" />
                <circle cx="176" cy="220" r="3.2" fill="#ffffff" opacity="0.55" />
                <circle cx="260" cy="220" r="3.2" fill="#ffffff" opacity="0.55" />
                <circle cx="172" cy="198" r="2" fill="#ffffff" opacity="0.8" />
                <circle cx="256" cy="198" r="2" fill="#ffffff" opacity="0.8" />
              </g>
              <path d="M138 202 C146 176 190 176 198 202" stroke="#20141a" strokeWidth="6.5" strokeLinecap="round" fill="none" />
              <path d="M222 202 C230 176 274 176 282 202" stroke="#20141a" strokeWidth="6.5" strokeLinecap="round" fill="none" />
            </g>

            {/* nose */}
            <ellipse cx="210" cy="246" rx="14" ry="10" fill="#8a5233" opacity="0.4" />
            <ellipse cx="205" cy="238" rx="8" ry="5" fill="#e9b487" opacity="0.6" />
            <ellipse cx="204" cy="251" rx="3" ry="2" fill="#5a2f1a" opacity="0.45" />
            <ellipse cx="216" cy="251" rx="3" ry="2" fill="#5a2f1a" opacity="0.45" />
            <path d="M198 244 Q210 252 222 244" stroke="#7d4a30" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.35" />

            {/* smile */}
            <path d="M144 264 Q141 274 148 282" stroke="#7d4a30" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.35" />
            <path d="M276 264 Q279 274 272 282" stroke="#7d4a30" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.35" />
            <path d="M150 268 Q210 280 270 268 C262 324 158 324 150 268 Z" fill="url(#m-mouth)" />
            <g clipPath="url(#m-mouth-clip)">
              <ellipse cx="210" cy="315" rx="27" ry="12" fill="url(#m-tongue)" />
              <path d="M160 276 Q210 286 260 276 C258 296 242 304 210 304 C178 304 162 296 160 276 Z" fill="url(#m-teeth)" />
            </g>
            <path d="M188 328 Q210 334 232 328" stroke="#e6a17f" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.35" />
          </g>
        </g>
      </svg>
    </div>
  );
}
