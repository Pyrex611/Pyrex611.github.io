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
          <radialGradient id="m-skin" cx="38%" cy="28%" r="82%">
            <stop offset="0%" stopColor="#c98a61" />
            <stop offset="42%" stopColor="#b0724a" />
            <stop offset="78%" stopColor="#96593a" />
            <stop offset="100%" stopColor="#7d4a30" />
          </radialGradient>
          <linearGradient id="m-face-shade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="45%" stopColor="#4a2716" stopOpacity="0" />
            <stop offset="100%" stopColor="#4a2716" stopOpacity="0.34" />
          </linearGradient>
          <radialGradient id="m-sheen" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="m-blush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e07a58" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#e07a58" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="m-iris" cx="42%" cy="36%" r="68%">
            <stop offset="0%" stopColor="#8a552c" />
            <stop offset="52%" stopColor="#432613" />
            <stop offset="100%" stopColor="#1e1008" />
          </radialGradient>
          <linearGradient id="m-sclera" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eef2f8" />
            <stop offset="45%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e6ecf5" />
          </linearGradient>
          <linearGradient id="m-hair" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#27314c" />
            <stop offset="42%" stopColor="#141b2e" />
            <stop offset="100%" stopColor="#0a0e1a" />
          </linearGradient>
          <linearGradient id="m-mouth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5c2216" />
            <stop offset="100%" stopColor="#2c0f09" />
          </linearGradient>
          <linearGradient id="m-teeth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#dfe7f1" />
          </linearGradient>
          <linearGradient id="m-hood" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5a9bff" />
            <stop offset="45%" stopColor="#3575f0" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
          <linearGradient id="m-hood-arm" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1e40af" />
          </linearGradient>
          <linearGradient id="m-neck" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6e4029" />
            <stop offset="45%" stopColor="#8f5a3b" />
            <stop offset="100%" stopColor="#a06643" />
          </linearGradient>
          <linearGradient id="m-hand" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c98a61" />
            <stop offset="100%" stopColor="#93603f" />
          </linearGradient>
          <radialGradient id="m-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <clipPath id="m-head-clip">
            <path d="M210 86 C272 86 308 130 308 196 C308 256 272 302 210 302 C148 302 112 256 112 196 C112 130 148 86 210 86 Z" />
          </clipPath>
          <clipPath id="m-mouth-clip">
            <path d="M160 242 Q210 254 260 242 C254 290 166 290 160 242 Z" />
          </clipPath>
        </defs>

        <ellipse cx="210" cy="472" rx="128" ry="18" fill="url(#m-shadow)" />

        <g className="av-body">
          {/* neck */}
          <rect x="182" y="270" width="56" height="96" rx="26" fill="url(#m-neck)" />
          <ellipse cx="210" cy="292" rx="32" ry="14" fill="#4a2716" opacity="0.45" />

          {/* resting arm */}
          <rect
            x="64"
            y="372"
            width="48"
            height="106"
            rx="24"
            fill="url(#m-hood-arm)"
            transform="rotate(12 89 384)"
          />
          <ellipse cx="72" cy="458" rx="18" ry="16" fill="url(#m-hand)" />

          {/* torso */}
          <path d="M76 474 C76 410 108 372 162 356 L258 356 C312 372 344 410 344 474 Z" fill="url(#m-hood)" />
          <path d="M96 474 C98 420 122 386 162 368 C138 392 122 428 120 474 Z" fill="#ffffff" opacity="0.1" />
          <path d="M344 474 C344 420 316 384 270 366 C300 388 318 424 320 474 Z" fill="#0b1c4d" opacity="0.22" />

          {/* hood collar */}
          <path d="M148 358 C176 396 244 396 272 358 L282 382 C248 414 172 414 138 382 Z" fill="#1e3a8a" />
          <path d="M152 362 C178 392 242 392 268 362" stroke="#93c5fd" strokeWidth="4" fill="none" opacity="0.5" />

          {/* drawstrings */}
          <path d="M188 396 C186 412 184 422 183 434" stroke="#e8f0ff" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M232 396 C234 412 236 422 237 434" stroke="#e8f0ff" strokeWidth="6" strokeLinecap="round" fill="none" />
          <circle cx="183" cy="436" r="5" fill="#e8f0ff" />
          <circle cx="237" cy="436" r="5" fill="#e8f0ff" />

          {/* waving arm */}
          <g className="av-wave">
            <rect
              x="330"
              y="232"
              width="44"
              height="170"
              rx="22"
              fill="url(#m-hood)"
              transform="rotate(6 350 392)"
            />
            <rect
              x="330"
              y="240"
              width="44"
              height="16"
              rx="8"
              fill="#1e40af"
              transform="rotate(6 350 392)"
            />
            <g transform="rotate(6 350 392)">
              <g className="av-hand">
                <rect x="322" y="176" width="13" height="54" rx="6.5" fill="#b0724a" />
                <rect x="336.5" y="166" width="13" height="62" rx="6.5" fill="#b0724a" />
                <rect x="351" y="172" width="13" height="56" rx="6.5" fill="#b0724a" />
                <rect x="364.5" y="182" width="13" height="48" rx="6.5" fill="#b0724a" />
                <rect x="372" y="206" width="13" height="40" rx="6.5" fill="#a06643" transform="rotate(42 378 216)" />
                <ellipse cx="349" cy="214" rx="30" ry="28" fill="url(#m-hand)" />
                <path d="M334 222 q14 10 30 2" stroke="#7d4a30" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.5" />
              </g>
            </g>
          </g>
        </g>

        <g className="av-head">
          <g className="av-tilt">
            {/* ears */}
            <ellipse cx="108" cy="204" rx="18" ry="24" fill="#a66a45" />
            <ellipse cx="112" cy="204" rx="8.5" ry="13" fill="#7d4a30" />
            <ellipse cx="312" cy="204" rx="18" ry="24" fill="#a66a45" />
            <ellipse cx="308" cy="204" rx="8.5" ry="13" fill="#7d4a30" />

            {/* head */}
            <path
              d="M210 86 C272 86 308 130 308 196 C308 256 272 302 210 302 C148 302 112 256 112 196 C112 130 148 86 210 86 Z"
              fill="url(#m-skin)"
            />

            {/* soft shading clipped to head */}
            <g clipPath="url(#m-head-clip)">
              <rect x="112" y="86" width="196" height="216" fill="url(#m-face-shade)" />
              <ellipse cx="186" cy="150" rx="80" ry="54" fill="url(#m-sheen)" />
              <ellipse cx="144" cy="248" rx="36" ry="23" fill="url(#m-blush)" />
              <ellipse cx="276" cy="248" rx="36" ry="23" fill="url(#m-blush)" />
              <path
                d="M114 196 C108 132 146 80 210 80 C276 80 312 132 307 196 C300 164 282 146 262 138 C244 154 176 156 152 142 C132 154 120 172 114 196 Z"
                fill="#3a1e12"
                opacity="0.35"
                transform="translate(0 8)"
              />
            </g>

            {/* hair */}
            <path
              d="M112 196 C106 128 146 78 210 78 C276 78 314 128 308 196 C302 166 290 148 272 138 C252 152 178 156 152 140 C132 152 118 170 112 196 Z"
              fill="url(#m-hair)"
            />
            <path d="M158 108 C182 88 238 88 262 108" stroke="#5b6d99" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.7" />
            <path d="M180 99 C198 92 222 92 238 99" stroke="#8fa3cc" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />
            <path d="M112 180 C110 192 111 202 116 210 L128 204 C123 196 121 186 121 176 Z" fill="#0d1220" />
            <path d="M308 180 C310 192 309 202 304 210 L292 204 C297 196 299 186 299 176 Z" fill="#0d1220" />

            {/* brows */}
            <path d="M150 158 Q174 144 200 153" stroke="#1b141a" strokeWidth="11" strokeLinecap="round" fill="none" />
            <path d="M220 153 Q246 144 270 158" stroke="#1b141a" strokeWidth="11" strokeLinecap="round" fill="none" />

            {/* eyes */}
            <g className="av-eyes">
              <ellipse cx="172" cy="193" rx="24" ry="27" fill="url(#m-sclera)" />
              <ellipse cx="248" cy="193" rx="24" ry="27" fill="url(#m-sclera)" />
              <g className="av-pupils">
                <circle cx="172" cy="197" r="13" fill="url(#m-iris)" />
                <circle cx="248" cy="197" r="13" fill="url(#m-iris)" />
                <circle cx="172" cy="198" r="6" fill="#0a0603" />
                <circle cx="248" cy="198" r="6" fill="#0a0603" />
                <circle cx="177" cy="190" r="5" fill="#ffffff" />
                <circle cx="253" cy="190" r="5" fill="#ffffff" />
                <circle cx="166" cy="204" r="2.4" fill="#ffffff" opacity="0.85" />
                <circle cx="242" cy="204" r="2.4" fill="#ffffff" opacity="0.85" />
                <circle cx="179" cy="205" r="1.5" fill="#ffffff" opacity="0.5" />
                <circle cx="255" cy="205" r="1.5" fill="#ffffff" opacity="0.5" />
              </g>
              <path d="M148 180 Q172 161 196 180" stroke="#1c1216" strokeWidth="6" strokeLinecap="round" fill="none" />
              <path d="M224 180 Q248 161 272 180" stroke="#1c1216" strokeWidth="6" strokeLinecap="round" fill="none" />
            </g>

            {/* nose */}
            <path d="M207 196 C204 208 203 216 206 222" stroke="#e0a07a" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.5" />
            <path d="M196 226 Q210 237 224 226" stroke="#74432a" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.6" />
            <ellipse cx="202" cy="227" rx="3" ry="2" fill="#5a3220" opacity="0.5" />
            <ellipse cx="218" cy="227" rx="3" ry="2" fill="#5a3220" opacity="0.5" />

            {/* smile */}
            <path d="M160 242 Q210 254 260 242 C254 290 166 290 160 242 Z" fill="url(#m-mouth)" />
            <g clipPath="url(#m-mouth-clip)">
              <ellipse cx="210" cy="277" rx="24" ry="11" fill="#c2564d" />
              <path d="M168 246 Q210 258 252 246 C249 264 236 271 210 271 C184 271 171 264 168 246 Z" fill="url(#m-teeth)" />
            </g>
            <path d="M186 286 Q210 292 234 286" stroke="#e8a888" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.4" />
          </g>
        </g>
      </svg>
    </div>
  );
}
