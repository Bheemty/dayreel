"use client";

export function BrandMark({
  size = 28,
  framed = true,
  className = "",
}: {
  size?: number;
  framed?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {framed && (
        <rect
          width="120"
          height="120"
          rx="28"
          fill="var(--dr-surface-tint)"
        />
      )}
      <rect
        x="24"
        y="72"
        width="46"
        height="16"
        rx="8"
        fill="var(--dr-primary)"
        opacity="0.34"
      />
      <rect
        x="34"
        y="50"
        width="54"
        height="16"
        rx="8"
        fill="var(--dr-primary)"
        opacity="0.68"
      />
      <rect
        x="26"
        y="28"
        width="44"
        height="16"
        rx="8"
        fill="var(--dr-primary)"
      />
      <circle cx="86" cy="36" r="10" fill="var(--dr-pulse)" />
    </svg>
  );
}
