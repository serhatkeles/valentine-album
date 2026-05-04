import { motion } from "framer-motion";
import { useState } from "react";
import PolaroidCard from "./PolaroidCard";

function CollageSlide({ slide }) {
  const [activeImageId, setActiveImageId] = useState(null);
  const hasText = Boolean(slide.text?.trim());
  const hasCustomTitleLines = Boolean(slide.titleLines?.length);
  const isCentered = slide.titleAlign === "center";

  return (
    <div className="radius-panel flex flex-1 flex-col bg-[linear-gradient(180deg,rgba(255,251,248,0.9),rgba(248,231,236,0.92))] p-5 shadow-soft">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42 }}
        className={`font-note text-2xl text-dusk ${isCentered ? "text-center" : ""}`}
      >
        {slide.eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.46, delay: 0.07 }}
        className={`hero-title mt-1 font-serif text-[2.8rem] leading-[0.92] text-berry ${
          isCentered ? "mx-auto max-w-[12ch] text-center" : "max-w-[12ch]"
        }`}
      >
        {hasCustomTitleLines
          ? slide.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))
          : slide.title}
      </motion.h2>
      {hasText && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.12 }}
          className={`mt-3 max-w-[18rem] font-body text-[1.02rem] leading-7 text-berry/86 ${
            isCentered ? "mx-auto text-center" : ""
          }`}
        >
          {slide.text}
        </motion.p>
      )}

      <div className={`relative flex flex-1 items-center justify-center ${hasText ? "mt-6" : "mt-4"}`}>
        <div className="relative h-[22rem] w-full max-w-[20rem]">
          {slide.images.map((image, index) => {
            const isActive = image.id === activeImageId;

            return (
              <motion.button
              key={image.id}
              type="button"
              onClick={() =>
                setActiveImageId((currentId) =>
                  currentId === image.id ? null : image.id,
                )
              }
              aria-label={`${image.alt} kartini one getir`}
              aria-pressed={isActive}
              className="absolute bg-transparent p-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-rosewood/35"
              animate={{
                scale: isActive ? 1.02 : 1,
                y: isActive ? -8 : 0,
              }}
              transition={{
                duration: 0.22,
                ease: "easeOut",
              }}
              style={{
                left: image.position.left,
                top: image.position.top,
                width: image.position.width,
                zIndex: isActive ? 20 : index + 1,
              }}
            >
              <PolaroidCard
                alt={image.alt}
                aspectRatio={image.aspectRatio || "aspect-[4/5]"}
                image={image.src}
                note={image.note}
                objectPosition={image.objectPosition}
                rotation={image.rotation}
                className="w-full"
              />
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default CollageSlide;
