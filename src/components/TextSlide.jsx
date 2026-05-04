import { motion } from "framer-motion";

function TextSlide({ slide }) {
  const hasCustomTitleLines = Boolean(slide.titleLines?.length);
  const isCentered = slide.titleAlign === "center";

  return (
    <div className="radius-panel flex flex-1 flex-col justify-center bg-[linear-gradient(180deg,rgba(255,250,246,0.84),rgba(249,237,239,0.96))] p-6 shadow-soft">
      {slide.eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.04 }}
          className={`font-note text-2xl text-dusk ${isCentered ? "text-center" : ""}`}
        >
          {slide.eyebrow}
        </motion.p>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08 }}
        className={`hero-title mt-2 font-serif text-[3.85rem] leading-[0.9] text-berry sm:text-5xl ${
          isCentered ? "mx-auto max-w-[11ch] text-center" : "max-w-[10ch]"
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

      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.09,
              delayChildren: 0.18,
            },
          },
        }}
        className={`mt-6 space-y-4 ${isCentered ? "mx-auto max-w-[18rem] text-center" : ""}`}
      >
        {slide.paragraphs?.map((paragraph) => (
          <motion.p
            key={paragraph}
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
            className="font-body text-[1.12rem] leading-8 text-berry/86"
          >
            {paragraph}
          </motion.p>
        ))}
      </motion.div>
    </div>
  );
}

export default TextSlide;
