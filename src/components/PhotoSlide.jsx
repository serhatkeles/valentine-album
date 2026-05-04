import { motion } from "framer-motion";
import PolaroidCard from "./PolaroidCard";

function PhotoSlide({ slide }) {
  const hasCustomTitleLines = Boolean(slide.titleLines?.length);
  const isCentered = slide.titleAlign === "center";

  return (
    <div className="flex flex-1 flex-col">
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={`font-note text-2xl text-dusk ${isCentered ? "text-center" : ""}`}
      >
        {slide.eyebrow}
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.46, delay: 0.08 }}
        className={`hero-title mt-1 font-serif text-[3.75rem] leading-[0.9] text-berry sm:text-5xl ${
          isCentered ? "mx-auto max-w-[11ch] text-center" : "max-w-[11ch]"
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

      <div className="mt-5 flex flex-1 items-center justify-center">
        <PolaroidCard
          alt={slide.title}
          aspectRatio={slide.aspectRatio}
          image={slide.image}
          note={slide.text}
          objectPosition={slide.objectPosition}
          priority={slide.priority}
          rotation={slide.rotation}
          className="w-full max-w-[18.5rem]"
        />
      </div>
    </div>
  );
}

export default PhotoSlide;
