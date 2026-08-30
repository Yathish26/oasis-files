"use client";

import { useState } from "react";

// Cover image with a soft placeholder instead of a broken-image icon
export function SafeCoverImage({ src, alt, className }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-indigo-100 via-fuchsia-100 to-amber-100 ${className}`}>
        <svg viewBox="0 0 24 24" fill="none" className="w-10 h-10 text-indigo-300">
          <path
            d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="9" cy="10" r="1.75" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="m5 17 4.5-4.5a2 2 0 0 1 2.83 0L15 15.17l1.17-1.17a2 2 0 0 1 2.83 0L21 16"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

// Author avatar with initials fallback instead of a broken-image icon
export function SafeAvatar({ src, alt, className }) {
  const [failed, setFailed] = useState(false);
  const initial = (alt || "?").trim().charAt(0).toUpperCase();

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white font-semibold ${className}`}
      >
        {initial}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
