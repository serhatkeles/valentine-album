import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import IntroScreen from "./components/IntroScreen";
import ProgressDots from "./components/ProgressDots";
import SlideViewer from "./components/SlideViewer";
import { slides } from "./data/slides";

const floatingOrbs = [
  "left-[8%] top-[9%] h-24 w-24 bg-white/35",
  "right-[10%] top-[18%] h-28 w-28 bg-petal/45",
  "left-[12%] bottom-[18%] h-20 w-20 bg-plumDust/40",
  "right-[14%] bottom-[10%] h-24 w-24 bg-white/25",
];

function App() {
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
    <main className="relative min-h-screen overflow-hidden bg-[#f7ebe7] px-4 py-6 text-berry sm:px-6">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.92),_rgba(255,245,242,0.65)_32%,_transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(145deg,_rgba(255,248,244,0.65),_rgba(236,211,219,0.72)_40%,_rgba(250,239,243,0.82))]" />
        {floatingOrbs.map((orb, index) => (
          <span
            key={orb}
            className={`absolute rounded-full blur-3xl ${orb} ${
              index % 2 === 0 ? "animate-drift" : "animate-pulseSoft"
            }`}
          />
        ))}
        <div className="absolute inset-0 opacity-40 mix-blend-soft-light">
          <div className="h-full w-full bg-grain" />
        </div>
      </div>

      <div className="radius-shell relative mx-auto flex min-h-[calc(100vh-3rem)] max-w-[440px] flex-col overflow-hidden border border-white/55 bg-white/45 shadow-[0_25px_80px_rgba(118,56,78,0.18)] backdrop-blur-xl">
        <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,_rgba(255,255,255,0.72),_transparent)]" />
        <div className="relative flex min-h-[calc(100vh-3rem)] min-w-0 flex-col px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-[calc(1.25rem+env(safe-area-inset-top))]">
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
        </div>
      </div>
    </main>
  );
}

export default App;
