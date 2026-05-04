import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import GeneratedReplyCard from "./GeneratedReplyCard";

const detailItems = [
  { label: "Tarih", value: "7 Mayıs" },
  { label: "Saat", value: "Belirsiz" },
  { label: "Yer", value: "Sürpriz" },
];

function InviteSlide({
  slide,
  onAcceptInvite,
  hasAcceptedInvite,
  selectedAnswer,
}) {
  const [noAttemptCount, setNoAttemptCount] = useState(0);

  const noButtonPositions = useMemo(
    () => [
      { left: "55%", top: "6%", rotate: 4 },
      { left: "8%", top: "54%", rotate: -5 },
      { left: "58%", top: "56%", rotate: 3 },
      { left: "22%", top: "12%", rotate: -4 },
      { left: "46%", top: "30%", rotate: 6 },
      { left: "10%", top: "30%", rotate: -2 },
    ],
    [],
  );

  const noButtonPosition = noButtonPositions[noAttemptCount % noButtonPositions.length];
  const handleNoAttempt = () => {
    setNoAttemptCount((count) => count + 1);
  };

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, rotateX: -8 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="radius-panel flex min-h-0 flex-1 flex-col overflow-hidden border border-white/70 bg-[linear-gradient(180deg,rgba(255,251,248,0.96),rgba(247,233,237,0.94))] p-5 shadow-polaroid sm:p-6"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-[linear-gradient(180deg,rgba(255,255,255,0.72),transparent)]" />

        <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto pr-1">
          <h2 className="hero-title mt-1 text-center font-serif text-[3.15rem] leading-[0.9] text-berry sm:mt-3 sm:text-5xl">
            {slide.questionLines?.length ? (
              slide.questionLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))
            ) : (
              slide.question
            )}
          </h2>
          <p className="mx-auto mt-4 max-w-[17rem] text-center font-body text-[1rem] leading-7 text-berry/84 sm:mt-5 sm:text-[1.06rem]">
            {slide.note}
          </p>

          <div className="radius-card mt-6 grid gap-2.5 border border-white/70 bg-white/55 p-3.5 sm:mt-7 sm:gap-3 sm:p-4">
            {detailItems.map((item) => (
              <div
                key={item.label}
                className="radius-soft flex items-center justify-between bg-white/65 px-4 py-3"
              >
                <span className="text-sm uppercase tracking-[0.22em] text-rosewood/70">
                  {item.label}
                </span>
                <span className="font-body text-base text-berry sm:text-lg">{item.value}</span>
              </div>
            ))}
          </div>

          {!hasAcceptedInvite && (
            <div className="mt-6 shrink-0 sm:mt-7">
              <motion.button
                type="button"
                onClick={() => onAcceptInvite(slide.primaryAnswer)}
                animate={
                  noAttemptCount > 0
                    ? {
                        boxShadow: [
                          "0 10px 26px rgba(127,73,93,0.20)",
                          "0 0 0 8px rgba(127,73,93,0.10)",
                          "0 10px 26px rgba(127,73,93,0.22)",
                        ],
                        scale: [1, 1.025, 1],
                      }
                    : {
                        boxShadow: "0 10px 26px rgba(127,73,93,0.20)",
                        scale: 1,
                      }
                }
                transition={
                  noAttemptCount > 0
                    ? {
                        duration: 1.8,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }
                    : { duration: 0.2 }
                }
                className="radius-pill w-full border border-white/70 bg-rosewood px-5 py-4 font-body text-lg text-white shadow-soft transition hover:bg-[#6f4050] focus:outline-none focus:ring-2 focus:ring-rosewood/40"
              >
                {slide.primaryAnswer}
              </motion.button>

              <div className="radius-card relative mt-3 h-20 overflow-hidden border border-dashed border-rosewood/15 bg-white/45 sm:mt-4 sm:h-24">
                <motion.button
                  type="button"
                  aria-label={slide.secondaryAnswer}
                  onMouseEnter={handleNoAttempt}
                  onPointerDown={(event) => {
                    event.preventDefault();
                    handleNoAttempt();
                  }}
                  onFocus={handleNoAttempt}
                  animate={{
                    left: noButtonPosition.left,
                    top: noButtonPosition.top,
                    rotate: noButtonPosition.rotate,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 20,
                  }}
                  className="radius-pill absolute border border-rosewood/20 bg-white px-4 py-2.5 font-body text-sm text-rosewood shadow-soft focus:outline-none touch-none"
                >
                  {slide.secondaryAnswer}
                </motion.button>
              </div>
            </div>
          )}

          {hasAcceptedInvite && selectedAnswer && (
            <GeneratedReplyCard
              answer={selectedAnswer}
              shareCard={slide.shareCard}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default InviteSlide;
