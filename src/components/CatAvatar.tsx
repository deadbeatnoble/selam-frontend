export default function CatAvatar({ size = 48, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="32" cy="58" rx="18" ry="6" fill="currentColor" opacity="0.15" />
      <path
        d="M18 28 L12 14 L22 22 Z M46 28 L52 14 L42 22 Z"
        fill="currentColor"
        opacity="0.9"
      />
      <ellipse cx="32" cy="38" rx="22" ry="20" fill="currentColor" />
      <ellipse cx="32" cy="52" rx="14" ry="12" fill="currentColor" opacity="0.95" />
      <circle cx="24" cy="34" r="3" fill="var(--bg-app, #0a1018)" />
      <circle cx="40" cy="34" r="3" fill="var(--bg-app, #0a1018)" />
      <circle cx="25" cy="33" r="1" fill="white" opacity="0.6" />
      <circle cx="41" cy="33" r="1" fill="white" opacity="0.6" />
      <ellipse cx="32" cy="40" rx="2" ry="1.5" fill="var(--bg-app, #0a1018)" opacity="0.5" />
      <path d="M28 42 Q32 45 36 42" stroke="var(--bg-app, #0a1018)" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.4" />
      <path d="M20 38 L14 37 M20 40 L14 41 M44 38 L50 37 M44 40 L50 41" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
      <path d="M26 58 L30 62 L34 58" fill="currentColor" opacity="0.7" />
    </svg>
  );
}
