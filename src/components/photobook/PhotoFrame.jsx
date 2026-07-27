import { useState } from "react";

// Tek bir fotoğraf hücresi. Görsel yüklenmezse yumuşak bir placeholder gösterir
// (PolaroidCard'daki onError deseniyle aynı mantık).
function PhotoFrame({ src, alt = "", className = "", objectPosition = "center" }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`overflow-hidden bg-[linear-gradient(145deg,#e9e2d6,#f5f0e7_55%,#dcd3c6)] ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
          style={{ objectPosition }}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-[#b8ae9e]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            className="h-8 w-8"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <circle cx="8.5" cy="10" r="1.5" />
            <path d="M21 16l-5-5-4 4-2-2-7 7" />
          </svg>
        </div>
      )}
    </div>
  );
}

export default PhotoFrame;
