export default function CompanionIcon({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="compGrad" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0%" stopColor="#2dd4bf" />
          <stop offset="50%" stopColor="#0d9488" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="22" fill="url(#compGrad)" opacity="0.15" />
      <path
        d="M14 22 C14 14 19 10 24 10 C29 10 34 14 34 22 C34 28 30 32 24 36 C18 32 14 28 14 22 Z"
        fill="url(#compGrad)"
      />
      <path
        d="M10 26 C8 30 9 34 12 35 C11 32 11 29 12 27 Z M38 26 C40 30 39 34 36 35 C37 32 37 29 36 27 Z"
        fill="url(#compGrad)"
        opacity="0.7"
      />
      <circle cx="19" cy="21" r="2" fill="white" />
      <circle cx="29" cy="21" r="2" fill="white" />
      <path d="M20 27 Q24 30 28 27" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path
        d="M24 36 L24 40 M22 40 L26 40"
        stroke="url(#compGrad)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
