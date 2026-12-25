"use client";

import { useState } from "react";

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export default function FoodImage({
  src,
  alt,
  className = "",
  fallbackLabel,
}: FoodImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1f1212] via-[#171717] to-[#261b08] text-center p-6 ${className}`}
      >
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mb-3 opacity-80"
        >
          <circle cx="32" cy="32" r="28" stroke="#FFC72C" strokeWidth="2.5" strokeDasharray="6 4" />
          <path
            d="M20 42L32 16L44 42C36 45 28 45 20 42Z"
            fill="#E51920"
            fillOpacity="0.85"
            stroke="#FFC72C"
            strokeWidth="2"
          />
          <circle cx="30" cy="30" r="2.5" fill="#FFC72C" />
          <circle cx="36" cy="35" r="2.5" fill="#FFC72C" />
          <circle cx="28" cy="37" r="2" fill="#FFF8EE" />
        </svg>
        <span className="font-display text-lg tracking-wider text-[#FFC72C] uppercase">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
