export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <span className="logo-mark" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="32" cy="37" rx="17" ry="19" fill="#a66d47" />
        <path
          d="M15 35 C15 22 22 14 32 14 C42 14 49 22 49 35 C47 28 43 24 38 22 C32 27 23 28 20 25 C17 27 16 31 15 35 Z"
          fill="#0f1424"
        />
        <circle cx="25" cy="37" r="2.7" fill="#17110c" />
        <circle cx="39" cy="37" r="2.7" fill="#17110c" />
        <path d="M25 45 Q32 51 39 45" stroke="#3d1d12" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    </span>
  );
}
