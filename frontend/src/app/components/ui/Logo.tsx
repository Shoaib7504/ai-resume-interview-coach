export default function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="sparkle-g" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="35%" stopColor="#2563EB" />
          <stop offset="70%" stopColor="#1E3A5F" />
          <stop offset="100%" stopColor="#0F172A" />
        </radialGradient>
      </defs>
      <path
        d="M50 2 C55.5 34 66 44.5 98 50 C66 55.5 55.5 66 50 98 C44.5 66 34 55.5 2 50 C34 44.5 44.5 34 50 2 Z"
        fill="url(#sparkle-g)"
      />
      <circle cx="50" cy="50" r="6" fill="#EFF6FF" opacity="0.95" />
    </svg>
  );
}
