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
          <radialGradient id="m-skin" cx="40%" cy="26%" r="88%">
            <stop offset="0%" stopColor="#c59d87" />
            <stop offset="26%" stopColor="#bb9179" />
            <stop offset="56%" stopColor="#ab7f66" />
            <stop offset="82%" stopColor="#94674d" />
            <stop offset="100%" stopColor="#785036" />
          </radialGradient>
          <radialGradient id="m-face-edge" cx="42%" cy="32%" r="74%">
            <stop offset="58%" stopColor="#5e3b29" stopOpacity="0" />
            <stop offset="86%" stopColor="#5e3b29" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#5e3b29" stopOpacity="0.5" />
          </radialGradient>
          <radialGradient id="m-sheen" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="m-blush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c98870" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#c98870" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="m-iris" cx="45%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#6f4d25" />
            <stop offset="35%" stopColor="#44301b" />
            <stop offset="70%" stopColor="#201407" />
            <stop offset="100%" stopColor="#0f0904" />
          </radialGradient>
          <linearGradient id="m-sclera" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ccd3dd" />
            <stop offset="28%" stopColor="#eef0f2" />
            <stop offset="70%" stopColor="#e2e1dd" />
            <stop offset="100%" stopColor="#cfccc8" />
          </linearGradient>
          <linearGradient id="m-hair" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#514b47" />
            <stop offset="30%" stopColor="#423d3a" />
            <stop offset="60%" stopColor="#322e2c" />
            <stop offset="85%" stopColor="#211f1e" />
            <stop offset="100%" stopColor="#191716" />
          </linearGradient>
          <linearGradient id="m-nose" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c19982" />
            <stop offset="55%" stopColor="#b78c74" />
            <stop offset="100%" stopColor="#a87b61" />
          </linearGradient>
          <linearGradient id="m-lip" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b27c65" />
            <stop offset="55%" stopColor="#a26d57" />
            <stop offset="100%" stopColor="#8e5d47" />
          </linearGradient>
          <linearGradient id="m-teeth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f2f1ed" />
            <stop offset="55%" stopColor="#e3e2de" />
            <stop offset="100%" stopColor="#cccac6" />
          </linearGradient>
          <linearGradient id="m-ear" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c09580" />
            <stop offset="55%" stopColor="#a67960" />
            <stop offset="100%" stopColor="#8a5d45" />
          </linearGradient>
          <linearGradient id="m-pod" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#eef0f1" />
            <stop offset="100%" stopColor="#d2d5d8" />
          </linearGradient>
          <linearGradient id="m-neck" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7f5238" />
            <stop offset="45%" stopColor="#9c6d50" />
            <stop offset="100%" stopColor="#b98d74" />
          </linearGradient>
          <linearGradient id="m-hand" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c9a08d" />
            <stop offset="100%" stopColor="#9a6c51" />
          </linearGradient>
          <linearGradient id="m-finger" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cba590" />
            <stop offset="100%" stopColor="#ae8066" />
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
          <radialGradient id="m-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <clipPath id="m-head-clip">
            <path d="M150 150 C158 130 180 120 206 116 C250 111 300 107 335 110 C352 111 364 122 370 142 C377 162 382 184 387 212 C393 238 395 260 392 284 C387 312 375 338 356 360 C336 383 302 405 268 407 C236 407 204 394 182 373 C164 355 151 334 148 316 C145 294 147 268 150 244 C151 224 149 190 150 150 Z" />
          </clipPath>
          <clipPath id="m-eye-left">
            <path d="M165 235 C174 216 191 209 208 210 C228 211 242 222 248 239 C240 248 224 253 206 254 C188 254 174 247 165 235 Z" />
          </clipPath>
          <clipPath id="m-eye-right">
            <path d="M300 229 C310 210 326 202 341 203 C357 204 368 212 376 225 C367 237 351 243 336 243 C319 242 307 236 300 229 Z" />
          </clipPath>
          <clipPath id="m-mouth-clip">
            <path d="M194 327 C212 323 242 321 272 319 C298 317 318 313 334 314 C330 336 308 357 268 366 C234 371 208 356 194 327 Z" />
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
          <ellipse cx="210" cy="336" rx="35" ry="13" fill="#3a1c10" opacity="0.42" />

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
            {/* Head geometry authored in the 447px MEMOJI-SAMPLE space, then fitted into the hero bust */}
            <g transform="translate(61.5 40) scale(0.866) translate(-96 -48)">
              {/* ears */}
              <path d="M154 244 C134 235 113 239 103 256 C95 271 96 292 107 307 C117 320 135 327 154 323 Z" fill="url(#m-ear)" />
              <path d="M138 260 C124 268 116 282 118 296 C120 308 128 316 140 318 C132 306 128 292 132 278 C134 270 142 264 150 260 Z" fill="#7a4c34" opacity="0.55" />
              <path d="M148 248 C128 242 112 248 104 264" stroke="#d6ad96" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.3" />
              <path d="M366 206 C380 200 396 204 402 218 C406 232 403 252 395 266 C389 278 378 286 368 286 Z" fill="url(#m-ear)" />
              <ellipse cx="387" cy="243" rx="7" ry="17" fill="#7a4c34" opacity="0.5" />
              <path d="M372 210 C384 206 394 210 399 220" stroke="#d0a58f" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.35" />

              {/* head */}
              <path
                d="M150 150 C158 130 180 120 206 116 C250 111 300 107 335 110 C352 111 364 122 370 142 C377 162 382 184 387 212 C393 238 395 260 392 284 C387 312 375 338 356 360 C336 383 302 405 268 407 C236 407 204 394 182 373 C164 355 151 334 148 316 C145 294 147 268 150 244 C151 224 149 190 150 150 Z"
                fill="url(#m-skin)"
              />

              {/* soft 3D shading clipped to head */}
              <g clipPath="url(#m-head-clip)">
                <rect x="140" y="100" width="270" height="320" fill="url(#m-face-edge)" />
                <path
                  d="M126 238 C112 220 104 194 106 166 C110 130 128 100 154 78 C180 58 210 46 246 46 C290 46 328 62 354 92 C370 112 380 140 384 172 C387 190 385 204 378 213 C376 198 372 182 366 164 C360 142 348 126 330 119 C306 111 276 112 246 116 C216 120 190 125 168 136 C155 143 148 155 146 172 C144 190 144 214 146 234 C142 240 132 241 126 238 Z"
                  transform="translate(0 12)"
                  fill="#6f4631"
                  opacity="0.2"
                />
                <ellipse cx="240" cy="160" rx="96" ry="50" fill="url(#m-sheen)" opacity="0.5" />
                <ellipse cx="208" cy="264" rx="40" ry="14" fill="#d9b39d" opacity="0.12" />
                <ellipse cx="338" cy="252" rx="36" ry="13" fill="#d9b39d" opacity="0.12" />
                <ellipse cx="180" cy="292" rx="34" ry="22" fill="url(#m-blush)" />
                <ellipse cx="360" cy="272" rx="30" ry="20" fill="url(#m-blush)" />
                <ellipse cx="168" cy="316" rx="30" ry="42" fill="#7f5235" opacity="0.16" />
                <ellipse cx="366" cy="330" rx="28" ry="46" fill="#7f5235" opacity="0.18" />
                <ellipse cx="300" cy="398" rx="86" ry="16" fill="#7f5235" opacity="0.24" />
                <ellipse cx="180" cy="350" rx="24" ry="36" fill="#7f5235" opacity="0.2" />
                <path d="M246 304 C236 314 232 326 238 338" stroke="#8a5c42" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.22" />
                <path d="M320 316 C332 322 338 332 336 342" stroke="#8a5c42" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.16" />
              </g>

              {/* brows */}
              <path d="M146 195 C152 180 174 168 200 164 C214 162 228 165 237 172 C238 178 234 183 226 183 C200 180 172 190 154 200 C148 202 144 199 146 195 Z" fill="#33251f" />
              <path d="M290 185 C296 176 310 169 330 166 C350 164 368 170 383 180 C385 185 382 189 376 188 C356 181 336 180 318 184 C304 187 295 190 291 190 C288 189 288 187 290 185 Z" fill="#33251f" />

              {/* eyes */}
              <g className="av-eyes">
                <g clipPath="url(#m-eye-left)">
                  <ellipse cx="207" cy="236" rx="46" ry="32" fill="url(#m-sclera)" />
                  <ellipse cx="207" cy="213" rx="40" ry="10" fill="#8a97ab" opacity="0.3" />
                  <g className="av-pupils">
                    <circle cx="207" cy="240" r="27" fill="url(#m-iris)" />
                    <circle cx="207" cy="240" r="17" fill="#060403" />
                    <circle cx="193" cy="227" r="6" fill="#ffffff" />
                    <circle cx="217" cy="249" r="2.2" fill="#ffffff" opacity="0.65" />
                  </g>
                </g>
                <g clipPath="url(#m-eye-right)">
                  <ellipse cx="338" cy="226" rx="44" ry="30" fill="url(#m-sclera)" />
                  <ellipse cx="338" cy="205" rx="38" ry="9" fill="#8a97ab" opacity="0.3" />
                  <g className="av-pupils">
                    <circle cx="336" cy="224" r="26" fill="url(#m-iris)" />
                    <circle cx="336" cy="224" r="16.5" fill="#060403" />
                    <circle cx="322" cy="213" r="6" fill="#ffffff" />
                    <circle cx="345" cy="234" r="2.2" fill="#ffffff" opacity="0.65" />
                  </g>
                </g>
                <path d="M159 238 C170 218 190 208 208 209 C230 210 246 223 253 241" stroke="#1b1310" strokeWidth="8" strokeLinecap="round" fill="none" />
                <path d="M294 232 C306 212 325 201 341 202 C359 203 373 213 383 228" stroke="#1b1310" strokeWidth="8" strokeLinecap="round" fill="none" />
                <path d="M168 243 C180 255 202 261 222 258" stroke="#8a5c42" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.18" />
                <path d="M304 234 C316 244 338 250 356 243" stroke="#8a5c42" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.18" />
              </g>

              {/* nose */}
              <ellipse cx="294" cy="310" rx="30" ry="6" fill="#6f4631" opacity="0.25" />
              <path d="M290 254 C298 263 307 270 320 277 C337 286 337 304 317 311 C302 316 285 316 270 311 C250 304 250 286 266 277 C278 270 285 263 290 254 Z" fill="url(#m-nose)" />
              <ellipse cx="280" cy="281" rx="14" ry="9" fill="#d9b6a1" opacity="0.22" />
              <ellipse cx="259" cy="299" rx="9" ry="11" fill="#8a5a40" opacity="0.12" />
              <ellipse cx="327" cy="297" rx="9" ry="11" fill="#8a5a40" opacity="0.12" />
              <path d="M262 307 Q272 314 290 314" stroke="#7a4f38" strokeWidth="4.5" strokeLinecap="round" fill="none" opacity="0.25" />
              <path d="M298 314 Q314 313 324 305" stroke="#7a4f38" strokeWidth="4.5" strokeLinecap="round" fill="none" opacity="0.25" />

              {/* smile */}
              <path d="M186 318 C188 325 192 331 198 335" stroke="#7d5134" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.4" />
              <path d="M340 304 C339 311 336 316 330 320" stroke="#7d5134" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.4" />
              <ellipse cx="266" cy="374" rx="44" ry="7" fill="#704731" opacity="0.22" />
              <path d="M194 327 C212 323 242 321 272 319 C298 317 318 313 334 314 C330 336 308 357 268 366 C234 371 208 356 194 327 Z" fill="url(#m-lip)" />
              <g clipPath="url(#m-mouth-clip)">
                <path d="M207 330 C238 328 284 323 323 318 C320 329 309 337 288 342 C260 347 226 345 207 330 Z" fill="url(#m-teeth)" />
                <path d="M214 341 C244 346 284 341 316 328" stroke="#a8a7a5" strokeWidth="2" fill="none" opacity="0.45" />
                <path d="M232 352 Q268 361 302 342" stroke="#c69882" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.35" />
              </g>
              <path d="M196 326 C214 322 244 320 272 318 C298 316 318 312 334 313" stroke="#8a5a45" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.5" />

              {/* short cropped hair with comb texture */}
              <path
                d="M128 237 C114 220 106 194 108 168 C112 132 130 102 156 82 C182 62 212 50 246 50 C288 50 326 66 352 96 C368 116 378 142 382 172 C385 190 383 202 377 212 C375 197 371 181 365 163 C359 142 347 126 329 119 C305 111 276 112 246 116 C216 120 190 125 168 136 C155 143 149 155 147 172 C145 190 145 214 147 234 C143 240 134 240 128 237 Z"
                fill="url(#m-hair)"
              />
              <path d="M136 172 C146 136 168 106 200 86" stroke="#7a716a" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.42" />
              <path d="M142 196 C150 156 172 120 204 96" stroke="#7a716a" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.42" />
              <path d="M150 142 C170 108 200 82 238 68" stroke="#7a716a" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.42" />
              <path d="M174 114 C202 86 240 66 284 62" stroke="#7a716a" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.42" />
              <path d="M204 96 C238 74 278 64 316 74" stroke="#7a716a" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.42" />
              <path d="M236 86 C270 74 306 76 336 96" stroke="#7a716a" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.42" />
              <path d="M272 78 C300 78 330 94 350 118" stroke="#7a716a" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.42" />
              <path d="M304 96 C330 102 352 122 366 148" stroke="#7a716a" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.42" />
              <path d="M332 116 C352 130 366 154 374 182" stroke="#7a716a" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.42" />
              <path d="M146 160 C158 124 182 96 214 78" stroke="#141211" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.45" />
              <path d="M162 126 C190 96 226 74 266 66" stroke="#141211" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.45" />
              <path d="M192 104 C226 80 264 68 302 72" stroke="#141211" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.45" />
              <path d="M226 90 C260 76 298 76 328 88" stroke="#141211" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.45" />
              <path d="M286 80 C316 86 340 104 356 128" stroke="#141211" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.45" />
              <path d="M320 106 C344 116 362 140 372 168" stroke="#141211" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.45" />
              <path d="M258 78 C290 76 320 88 342 108" stroke="#6a625d" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.38" />
              <path d="M154 190 C160 156 178 124 208 100" stroke="#6a625d" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.35" />
              <path d="M160 150 C176 116 204 90 240 74" stroke="#7a716a" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.16" />
              <path d="M216 92 C252 72 292 68 326 84" stroke="#7a716a" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.16" />
              <path d="M282 80 C312 86 338 104 354 130" stroke="#7a716a" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.14" />
              <path d="M118 186 C120 204 124 218 132 230" stroke="#6a625d" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.3" />
              <path d="M112 196 C116 210 122 222 130 232" stroke="#2a2624" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.5" />
              <path d="M376 194 C372 206 366 216 358 224" stroke="#2a2624" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.5" />

              {/* AirPods */}
              <g transform="rotate(12 122 281)">
                <rect x="116.5" y="293" width="11" height="28" rx="5.5" fill="url(#m-pod)" stroke="#b3b7bb" strokeWidth="1" />
                <ellipse cx="122" cy="283" rx="10" ry="16" fill="url(#m-pod)" stroke="#b3b7bb" strokeWidth="1" />
                <ellipse cx="125.5" cy="285.5" rx="5" ry="9" fill="#cfd3d8" opacity="0.7" />
                <ellipse cx="118" cy="276" rx="3" ry="6" fill="#ffffff" opacity="0.9" />
                <ellipse cx="122" cy="321" rx="5.2" ry="2.8" fill="#93918d" />
              </g>
              <g transform="rotate(-4 387 250)">
                <rect x="381.5" y="250" width="11" height="27" rx="5.5" fill="url(#m-pod)" stroke="#b3b7bb" strokeWidth="1" />
                <ellipse cx="387" cy="241" rx="10" ry="15" fill="url(#m-pod)" stroke="#b3b7bb" strokeWidth="1" />
                <ellipse cx="383.5" cy="243.5" rx="5" ry="8.5" fill="#cfd3d8" opacity="0.7" />
                <ellipse cx="384" cy="235" rx="3" ry="5.5" fill="#ffffff" opacity="0.9" />
                <ellipse cx="387" cy="278" rx="5.2" ry="2.8" fill="#93918d" />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
