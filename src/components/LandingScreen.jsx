import { motion } from "framer-motion";
import PhotoFrame from "./photobook/PhotoFrame";

// Site-seviyesi açılış (kapak) ekranı. Sekmelerden ÖNCE gelir.
// Tam-bleed fotoğraf + "Photobook of us" başlığı; "İçeri gir" ile sekmeli
// yapıya geçilir. Kitap kapağı estetiğiyle uyumlu (ivory serif + altın hat).
const LANDING_PHOTO = "/images/photo1.jpg";

function LandingScreen({ onEnter }) {
  return (
    <motion.div
      className="relative min-h-screen w-full overflow-hidden bg-[#14100e]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <PhotoFrame
        src={LANDING_PHOTO}
        alt="Bizim fotoğrafımız"
        className="absolute inset-0 h-full w-full"
        objectPosition="center center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,16,14,0.45),rgba(20,16,14,0.15)_35%,rgba(20,16,14,0.55)_70%,rgba(20,16,14,0.88))]" />

      <div className="relative flex min-h-screen flex-col items-center px-6 pb-[calc(2.5rem+env(safe-area-inset-bottom))] pt-[calc(3.5rem+env(safe-area-inset-top))] text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="flex flex-1 flex-col items-center justify-center"
        >
          <span className="h-[1px] w-12 bg-[#c9a24b]" />
          <h1 className="mt-6 font-serif text-[3.4rem] leading-[0.98] text-[#f3ead9] sm:text-6xl">
            Photobook
            <span className="mt-1 block font-note text-[2.6rem] italic text-[#e7cfa0] sm:text-5xl">
              of us
            </span>
          </h1>
          <span className="mt-6 h-[1px] w-12 bg-[#c9a24b]" />
        </motion.div>

        <motion.button
          type="button"
          onClick={onEnter}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="group flex items-center gap-3 rounded-full border border-[#c9a24b]/70 bg-white/10 px-8 py-4 text-[0.78rem] font-semibold uppercase tracking-[0.3em] text-[#f3ead9] backdrop-blur-md transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-[#c9a24b]/60"
        >
          İçeri gir
          <span aria-hidden="true" className="transition group-hover:translate-x-1">
            →
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
}

export default LandingScreen;
