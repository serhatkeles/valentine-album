import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import IntroScreen from "../components/IntroScreen";
import ProgressDots from "../components/ProgressDots";
import RomanticShell from "../components/RomanticShell";
import SlideViewer from "../components/SlideViewer";
import { slides } from "../data/slides";

// "3. Ayımız" sekmesi: intro ekranı + slayt gösterisi.
// Eski App.jsx'in tüm iç deneyimi (state + akış) buraya taşındı.
function AlbumTab() {
  const [hasStarted, setHasStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasAcceptedInvite, setHasAcceptedInvite] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState("");

  const isLastSlide = currentIndex === slides.length - 1;

  const currentSlide = useMemo(() => slides[currentIndex], [currentIndex]);

  const goNext = () => {
    setCurrentIndex((index) => Math.min(index + 1, slides.length - 1));
  };

  const goTo = (index) => {
    setCurrentIndex(index);
  };

  const handleRestart = () => {
    setHasAcceptedInvite(false);
    setSelectedAnswer("");
    setCurrentIndex(0);
    setHasStarted(false);
  };

  return (
    <RomanticShell>
      <AnimatePresence mode="wait">
        {!hasStarted ? (
        <motion.div
          key="intro"
          className="flex min-h-0 flex-1"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <IntroScreen onStart={() => setHasStarted(true)} />
        </motion.div>
      ) : (
        <motion.div
          key={currentSlide.id}
          className="flex min-h-0 flex-1 flex-col"
          initial={{ opacity: 0, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.02, y: -8 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <SlideViewer
            currentIndex={currentIndex}
            isLastSlide={isLastSlide}
            onAcceptInvite={(answer) => {
              setHasAcceptedInvite(true);
              setSelectedAnswer(answer);
            }}
            onNext={goNext}
            slide={currentSlide}
            hasAcceptedInvite={hasAcceptedInvite}
            selectedAnswer={selectedAnswer}
          />

          <div className="mt-5 flex shrink-0 items-center justify-between gap-3">
            <ProgressDots
              currentIndex={currentIndex}
              onSelect={goTo}
              total={slides.length}
            />

            <button
              type="button"
              onClick={isLastSlide ? handleRestart : goNext}
              className="radius-pill border border-white/70 bg-white/75 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-rosewood shadow-soft transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-rosewood/40"
            >
              {isLastSlide ? "Başa dön" : "Devam"}
            </button>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </RomanticShell>
  );
}

export default AlbumTab;
