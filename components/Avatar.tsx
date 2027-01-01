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
            <stop offset="0%" stopColor="#d8a47d" />
            <stop offset="38%" stopColor="#bf8a62" />
            <stop offset="74%" stopColor="#a36c48" />
            <stop offset="100%" stopColor="#845335" />
          </radialGradient>
          <radialGradient id="m-face-edge" cx="44%" cy="34%" r="72%">
            <stop offset="55%" stopColor="#4a2716" stopOpacity="0" />
            <stop offset="100%" stopColor="#4a2716" stopOpacity="0.3" />
          </radialGradient>
          <radialGradient id="m-sheen" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="m-blush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d97a58" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#d97a58" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="m-iris" cx="42%" cy="34%" r="72%">
            <stop offset="0%" stopColor="#a86a38" />
            <stop offset="48%" stopColor="#5f3518" />
            <stop offset="100%" stopColor="#241107" />
          </radialGradient>
          <linearGradient id="m-sclera" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dfe5ee" />
            <stop offset="35%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e4eaf3" />
          </linearGradient>
          <linearGradient id="m-hair" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#33363d" />
            <stop offset="45%" stopColor="#1b1d22" />
            <stop offset="100%" stopColor="#0d0e12" />
          </linearGradient>
          <linearGradient id="m-mouth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5a2418" />
            <stop offset="100%" stopColor="#38120c" />
          </linearGradient>
          <linearGradient id="m-teeth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#dbe4ef" />
          </linearGradient>
          <linearGradient id="m-nose" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b8825a" />
            <stop offset="55%" stopColor="#a97048" />
            <stop offset="100%" stopColor="#95603c" />
          </linearGradient>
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
            <stop offset="0%" stopColor="#734431" />
            <stop offset="45%" stopColor="#96603f" />
            <stop offset="100%" stopColor="#ad7350" />
          </linearGradient>
          <linearGradient id="m-ear" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c08a62" />
            <stop offset="100%" stopColor="#8a5434" />
          </linearGradient>
          <linearGradient id="m-hand" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d6a077" />
            <stop offset="100%" stopColor="#a56a44" />
          </linearGradient>
          <linearGradient id="m-finger" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d9a67d" />
            <stop offset="100%" stopColor="#bb825b" />
          </linearGradient>
          <radialGradient id="m-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <clipPath id="m-head-clip">
            <path d="M210 58 C276 58 325 108 325 188 C325 230 320 266 302 296 C284 326 252 350 210 350 C168 350 136 326 118 296 C100 266 95 230 95 188 C95 108 144 58 210 58 Z" />
          </clipPath>
          <clipPath id="m-eye-left">
            <path d="M140 218 C147 200 158 194 168 194 C180 194 189 202 194 216 C189 230 178 237 166 237 C154 237 145 230 140 218 Z" />
          </clipPath>
          <clipPath id="m-eye-right">
            <path d="M280 218 C275 200 262 194 252 194 C240 194 231 202 226 216 C231 230 242 237 254 237 C266 237 275 230 280 218 Z" />
          </clipPath>
          <clipPath id="m-mouth-clip">
            <path d="M160 286 Q210 296 260 286 C256 306 238 318 210 318 C182 318 164 306 160 286 Z" />
          </clipPath>
          <clipPath id="m-torso-clip">
            <path d="M96 498 C96 446 118 404 160 384 C172 394 190 400 210 400 C230 400 248 394 260 384 C302 404 324 446 324 498 C310 501 296 502 282 502 L138 502 C124 502 110 501 96 498 Z" />
          </clipPath>
        </defs>

        <ellipse cx="210" cy="494" rx="116" ry="14" fill="url(#m-shadow)" />

        <g className="av-body">
          {/* hood behind the neck */}
          <path d="M146 386 C160 360 260 360 274 386 C288 396 296 408 300 420 L120 420 C124 408 132 396 146 386 Z" fill="#17337f" />

          {/* neck */}
          <rect x="183" y="318" width="54" height="88" rx="24" fill="url(#m-neck)" />
          <ellipse cx="210" cy="336" rx="35" ry="13" fill="#3a1c10" opacity="0.45" />

          {/* torso with scoop neckline */}
          <g clipPath="url(#m-torso-clip)">
            <path d="M96 498 C96 446 118 404 160 384 C172 394 190 400 210 400 C230 400 248 394 260 384 C302 404 324 446 324 498 C310 501 296 502 282 502 L138 502 C124 502 110 501 96 498 Z" fill="url(#m-hood)" />
            <path d="M118 432 C132 410 152 398 178 392 C150 407 130 430 120 466 Z" fill="#ffffff" opacity="0.14" />
            <path d="M324 500 C320 456 300 416 260 394 C294 409 316 444 320 500 Z" fill="#0b1c4d" opacity="0.28" />
            <ellipse cx="210" cy="404" rx="90" ry="20" fill="#0f2559" opacity="0.38" />
            <path d="M104 478 C106 444 120 416 150 398" stroke="#bfdbfe" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.35" />
          </g>

          {/* rolled hood collar */}
          <path d="M158 384 C172 396 190 401 210 401 C230 401 248 396 262 384" stroke="#1d3a91" strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M160 381 C174 391 191 396 210 396 C229 396 246 391 260 381" stroke="#8bb7ff" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.45" />

          {/* drawstrings */}
          <path d="M196 410 C193 424 190 436 188 448" stroke="#edf3ff" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M224 410 C227 424 230 436 232 448" stroke="#edf3ff" strokeWidth="5" strokeLinecap="round" fill="none" />
          <circle cx="188" cy="450" r="4.5" fill="#edf3ff" />
          <circle cx="232" cy="450" r="4.5" fill="#edf3ff" />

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
                <rect x="349" y="202" width="13" height="38" rx="6.5" fill="url(#m-finger)" transform="rotate(38 355 216)" />
                <ellipse cx="327" cy="211" rx="26" ry="29" fill="url(#m-hand)" />
                <path d="M311 224 Q327 234 343 224" stroke="#8a5233" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.3" />
              </g>
            </g>
          </g>
        </g>

        <g className="av-head">
          <g className="av-tilt">
            {/* ears */}
            <ellipse cx="97" cy="232" rx="17" ry="26" fill="url(#m-ear)" />
            <ellipse cx="102" cy="234" rx="7.5" ry="13" fill="#71402a" opacity="0.6" />
            <ellipse cx="323" cy="232" rx="17" ry="26" fill="url(#m-ear)" />
            <ellipse cx="318" cy="234" rx="7.5" ry="13" fill="#71402a" opacity="0.6" />

            {/* head */}
            <path
              d="M210 58 C276 58 325 108 325 188 C325 230 320 266 302 296 C284 326 252 350 210 350 C168 350 136 326 118 296 C100 266 95 230 95 188 C95 108 144 58 210 58 Z"
              fill="url(#m-skin)"
            />

            {/* soft 3D shading clipped to head */}
            <g clipPath="url(#m-head-clip)">
              <rect x="95" y="58" width="230" height="292" fill="url(#m-face-edge)" />
              <path
                d="M91 206 C98 180 108 162 122 150 C140 136 170 144 210 144 C250 144 280 136 298 150 C312 162 322 180 329 206 L329 126 L91 126 Z"
                fill="#6b3a22"
                opacity="0.22"
              />
              <ellipse cx="176" cy="148" rx="72" ry="48" fill="url(#m-sheen)" />
              <ellipse cx="132" cy="268" rx="32" ry="20" fill="url(#m-blush)" />
              <ellipse cx="288" cy="268" rx="32" ry="20" fill="url(#m-blush)" />
            </g>

            {/* short cropped hair with fade */}
            <path
              d="M210 44 C280 44 332 98 334 176 C334 190 332 200 329 206 C322 180 312 162 298 150 C280 136 250 144 210 144 C170 144 140 136 122 150 C108 162 98 180 91 206 C88 200 86 190 86 176 C88 98 140 44 210 44 Z"
              fill="url(#m-hair)"
            />
            <path d="M132 114 C156 92 190 80 224 78" stroke="#555b66" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.42" />
            <path d="M146 128 C168 110 198 100 232 98" stroke="#4a4f59" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.38" />
            <path d="M118 150 C128 128 146 112 168 102" stroke="#414650" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4" />
            <path d="M246 86 C270 92 292 106 306 126" stroke="#555b66" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.38" />
            <path d="M262 104 C280 114 294 130 304 148" stroke="#474c56" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.38" />
            <path d="M108 172 C112 160 118 148 126 138" stroke="#3b4049" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4" />
            <path d="M176 96 C200 86 232 86 254 96" stroke="#5b6170" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.32" />
            <path d="M100 160 C108 138 122 122 140 110" stroke="#353a43" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.36" />
            <path d="M280 112 C294 126 304 142 310 160" stroke="#3d424c" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.36" />
            <path d="M92 184 C96 194 100 202 106 210" stroke="#2b2e35" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5" />
            <path d="M328 184 C324 194 320 202 314 210" stroke="#2b2e35" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5" />

            {/* AirPods */}
            <g>
              <rect x="89" y="232" width="7" height="23" rx="3.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" transform="rotate(-8 92 238)" />
              <ellipse cx="96.5" cy="228" rx="6.5" ry="8.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.8" />
              <ellipse cx="97" cy="229" rx="3" ry="4.5" fill="#dbe3ee" opacity="0.7" />
              <rect x="324" y="232" width="7" height="23" rx="3.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" transform="rotate(8 328 238)" />
              <ellipse cx="323.5" cy="228" rx="6.5" ry="8.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.8" />
              <ellipse cx="323" cy="229" rx="3" ry="4.5" fill="#dbe3ee" opacity="0.7" />
            </g>

            {/* brows */}
            <path d="M136 180 Q160 164 194 181" stroke="#2f1c14" strokeWidth="13" strokeLinecap="round" fill="none" opacity="0.95" />
            <path d="M226 181 Q260 164 284 180" stroke="#2f1c14" strokeWidth="13" strokeLinecap="round" fill="none" opacity="0.95" />

            {/* eyes */}
            <g className="av-eyes">
              <g clipPath="url(#m-eye-left)">
                <ellipse cx="166" cy="216" rx="30" ry="25" fill="url(#m-sclera)" />
                <g className="av-pupils">
                  <circle cx="166" cy="217" r="22" fill="url(#m-iris)" />
                  <circle cx="166" cy="217" r="12.5" fill="#0d0704" />
                  <circle cx="158" cy="207" r="8" fill="#ffffff" />
                  <circle cx="174.5" cy="226" r="3.4" fill="#ffffff" opacity="0.55" />
                  <circle cx="169" cy="204" r="2" fill="#ffffff" opacity="0.8" />
                </g>
              </g>
              <g clipPath="url(#m-eye-right)">
                <ellipse cx="254" cy="216" rx="30" ry="25" fill="url(#m-sclera)" />
                <g className="av-pupils">
                  <circle cx="254" cy="217" r="22" fill="url(#m-iris)" />
                  <circle cx="254" cy="217" r="12.5" fill="#0d0704" />
                  <circle cx="246" cy="207" r="8" fill="#ffffff" />
                  <circle cx="262.5" cy="226" r="3.4" fill="#ffffff" opacity="0.55" />
                  <circle cx="257" cy="204" r="2" fill="#ffffff" opacity="0.8" />
                </g>
              </g>
              <path d="M141 205 C151 188 184 185 196 202" stroke="#6f4329" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.35" />
              <path d="M279 205 C269 188 236 185 224 202" stroke="#6f4329" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.35" />
              <path d="M138 219 C145 199 158 192 168 192 C180 192 190 201 195 216" stroke="#201418" strokeWidth="5.2" strokeLinecap="round" fill="none" />
              <path d="M282 219 C274 199 262 192 252 192 C240 192 230 201 225 216" stroke="#201418" strokeWidth="5.2" strokeLinecap="round" fill="none" />
            </g>

            {/* nose */}
            <path d="M197 240 C201 235 219 235 223 240 C229 248 228 261 219 266 C213 269 207 269 201 266 C192 261 191 248 197 240 Z" fill="url(#m-nose)" />
            <ellipse cx="205" cy="245" rx="7" ry="4.5" fill="#f0c29a" opacity="0.32" />
            <path d="M198 264 Q210 271 222 264" stroke="#7d4a30" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.32" />
            <ellipse cx="202" cy="265" rx="2.5" ry="1.6" fill="#5a2f1a" opacity="0.3" />
            <ellipse cx="218" cy="265" rx="2.5" ry="1.6" fill="#5a2f1a" opacity="0.3" />

            {/* smile */}
            <path d="M152 282 Q149 292 156 299" stroke="#7d4a30" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.3" />
            <path d="M268 282 Q271 292 264 299" stroke="#7d4a30" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.3" />
            <path d="M160 286 Q210 296 260 286 C256 306 238 318 210 318 C182 318 164 306 160 286 Z" fill="url(#m-mouth)" />
            <g clipPath="url(#m-mouth-clip)">
              <path d="M166 288 Q210 299 254 288 C252 302 236 311 210 311 C184 311 168 302 166 288 Z" fill="url(#m-teeth)" />
            </g>
            <path d="M180 322 Q210 331 240 322" stroke="#7d4a30" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.35" />
          </g>
        </g>
      </svg>
    </div>
  );
}
