import { motion } from "framer-motion";
import { useState } from "react";

function PolaroidCard({
  alt,
  image,
  note,
  rotation = 0,
  objectPosition = "center",
  priority = false,
  className = "",
  aspectRatio = "aspect-[4/5]",
}) {
  const [hasImageError, setHasImageError] = useState(false);
  const hasNote = Boolean(note?.trim());

  return (
    <motion.figure
      initial={{ opacity: 0, y: 26, rotate: rotation - 1.5, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, rotate: rotation, scale: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`radius-polaroid relative border border-[#efe1d4] bg-paper p-3 shadow-polaroid ${className}`}
    >
      <div
        className={`radius-media relative overflow-hidden bg-[linear-gradient(160deg,#e8d8de,#f5ebe4_52%,#d7ccd4)] ${aspectRatio}`}
      >
        {!hasImageError && image ? (
          <img
            src={image}
            alt={alt}
            className="h-full w-full object-cover saturate-[0.92] sepia-[0.08]"
            style={{ objectPosition }}
            loading={priority ? "eager" : "lazy"}
            onError={() => setHasImageError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.88),_rgba(234,206,213,0.84)_42%,_rgba(214,194,207,0.92))] p-6 text-center">
            <div>
              <p className="font-serif text-3xl text-rosewood/90">Our Memory</p>
              <p className="mt-2 font-note text-2xl text-dusk">
                fotoğraf buraya gelecek
              </p>
            </div>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,248,241,0.16),transparent_42%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-35 mix-blend-soft-light">
          <div className="h-full w-full bg-grain" />
        </div>
      </div>

      {hasNote && (
        <figcaption className="min-h-16 pt-3 text-center font-note text-[1.75rem] leading-none text-dusk">
          {note}
        </figcaption>
      )}
    </motion.figure>
  );
}

export default PolaroidCard;
