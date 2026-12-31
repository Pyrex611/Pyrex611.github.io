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
        aria-label="Animated illustration of Clifford waving"
      >
        <defs>
          <radialGradient id="av-face" cx="42%" cy="34%" r="78%">
            <stop offset="0%" stopColor="#a66d47" />
            <stop offset="60%" stopColor="#95603e" />
            <stop offset="100%" stopColor="#84543a" />
          </radialGradient>
          <linearGradient id="av-hood" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
          <linearGradient id="av-hood-dark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
          <radialGradient id="av-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#000" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse className="av-shadow" cx="210" cy="472" rx="128" ry="18" fill="url(#av-shadow)" />

        <g className="av-body">
          {/* neck */}
          <rect x="182" y="272" width="56" height="92" rx="26" fill="#7c4e32" />
          <ellipse cx="210" cy="292" rx="30" ry="13" fill="#68402a" opacity="0.55" />

          {/* resting arm */}
          <rect
            x="66"
            y="370"
            width="46"
            height="106"
            rx="23"
            fill="url(#av-hood-dark)"
            transform="rotate(12 89 380)"
          />
          <ellipse cx="72" cy="458" rx="18" ry="16" fill="#8a5a3c" />

          {/* torso */}
          <path d="M78 474 C78 412 108 374 162 358 L258 358 C312 374 342 412 342 474 Z" fill="url(#av-hood)" />
          {/* collar */}
          <path d="M152 360 C176 394 244 394 268 360 L278 382 C246 412 174 412 142 382 Z" fill="#1e3a8a" />
          <path d="M154 362 C178 390 242 390 266 362" stroke="#60a5fa" strokeWidth="4" fill="none" opacity="0.45" />
          {/* drawstrings */}
          <path d="M188 394 C186 410 184 420 182 432" stroke="#dbeafe" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M232 394 C234 410 236 420 238 432" stroke="#dbeafe" strokeWidth="6" strokeLinecap="round" fill="none" />
          <circle cx="182" cy="434" r="5" fill="#dbeafe" />
          <circle cx="238" cy="434" r="5" fill="#dbeafe" />
          {/* bolt emblem */}
          <path d="M158 412 l-15 27 h12 l-6 23 21 -31 h-12 z" fill="#bfdbfe" opacity="0.92" />

          {/* waving arm */}
          <g className="av-wave">
            <rect
              x="330"
              y="232"
              width="44"
              height="170"
              rx="22"
              fill="url(#av-hood)"
              transform="rotate(6 350 392)"
            />
            <g transform="rotate(6 350 392)">
              <g className="av-hand">
                <rect x="322" y="176" width="13" height="54" rx="6.5" fill="#95603e" />
                <rect x="336.5" y="166" width="13" height="62" rx="6.5" fill="#95603e" />
                <rect x="351" y="172" width="13" height="56" rx="6.5" fill="#95603e" />
                <rect x="364.5" y="182" width="13" height="48" rx="6.5" fill="#95603e" />
                <rect x="372" y="206" width="13" height="40" rx="6.5" fill="#8a5a3c" transform="rotate(42 378 216)" />
                <ellipse cx="349" cy="214" rx="30" ry="28" fill="#95603e" />
                <path d="M334 222 q14 10 30 2" stroke="#7c4e32" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.6" />
              </g>
            </g>
          </g>
        </g>

        <g className="av-head">
          <g className="av-tilt">
            {/* ears */}
            <ellipse cx="114" cy="204" rx="17" ry="23" fill="#95603e" />
            <ellipse cx="117" cy="204" rx="8" ry="12" fill="#7c4e32" />
            <ellipse cx="306" cy="204" rx="17" ry="23" fill="#95603e" />
            <ellipse cx="303" cy="204" rx="8" ry="12" fill="#7c4e32" />

            {/* head */}
            <path
              d="M210 88 C270 88 306 130 306 194 C306 254 270 300 210 300 C150 300 114 254 114 194 C114 130 150 88 210 88 Z"
              fill="url(#av-face)"
            />

            {/* hair */}
            <path
              d="M114 190 C110 130 146 82 210 82 C274 82 310 130 306 190 C302 164 290 146 270 136 C250 150 176 154 152 138 C132 148 118 166 114 190 Z"
              fill="#0f1424"
            />
            <path d="M166 104 C188 92 234 92 256 106" stroke="#2b3550" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.85" />
            <path d="M114 176 C112 188 113 198 118 206 L128 200 C123 192 121 182 121 174 Z" fill="#0f1424" />
            <path d="M306 176 C308 188 307 198 302 206 L292 200 C297 192 299 182 299 174 Z" fill="#0f1424" />

            {/* cheeks */}
            <ellipse cx="150" cy="244" rx="20" ry="11" fill="#c97c5c" opacity="0.3" />
            <ellipse cx="270" cy="244" rx="20" ry="11" fill="#c97c5c" opacity="0.3" />

            {/* brows */}
            <path d="M156 160 Q176 149 198 156" stroke="#0f1424" strokeWidth="9" strokeLinecap="round" fill="none" />
            <path d="M222 156 Q244 149 264 160" stroke="#0f1424" strokeWidth="9" strokeLinecap="round" fill="none" />

            {/* eyes */}
            <g className="av-eyes">
              <ellipse cx="174" cy="196" rx="22" ry="24" fill="#ffffff" />
              <ellipse cx="246" cy="196" rx="22" ry="24" fill="#ffffff" />
              <g className="av-pupils">
                <circle cx="174" cy="198" r="10.5" fill="#17110c" />
                <circle cx="246" cy="198" r="10.5" fill="#17110c" />
                <circle cx="178" cy="193" r="3.8" fill="#ffffff" />
                <circle cx="250" cy="193" r="3.8" fill="#ffffff" />
                <circle cx="169" cy="204" r="2" fill="#ffffff" opacity="0.7" />
                <circle cx="241" cy="204" r="2" fill="#ffffff" opacity="0.7" />
              </g>
            </g>

            {/* nose */}
            <path d="M210 202 C204 216 199 224 205 230 C210 234 218 232 222 228" stroke="#6e4329" strokeWidth="6" strokeLinecap="round" fill="none" />

            {/* smile */}
            <path d="M166 246 C184 288 236 288 254 246 Z" fill="#3d1d12" />
            <path d="M173 248 C190 270 230 270 247 248 Z" fill="#ffffff" />
          </g>
        </g>
      </svg>
    </div>
  );
}
