import { motion } from "framer-motion";
import { useState } from "react";

function IntroScreen({ onStart }) {
  const [hasImageError, setHasImageError] = useState(false);

  return (
    <section className="radius-panel relative flex flex-1 flex-col justify-between overflow-hidden bg-[linear-gradient(180deg,rgba(255,251,246,0.92),rgba(248,232,234,0.88))] p-6 shadow-soft">
      <div className="pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light">
        <div className="absolute -left-10 top-16 h-36 w-36 rounded-full bg-white/70 blur-3xl" />
        <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-petal/60 blur-2xl" />
        <div className="absolute bottom-8 left-6 h-24 w-24 rounded-full bg-plumDust/40 blur-2xl" />
      </div>

      <motion.div
        className="relative"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.12,
            },
          },
        }}
      >
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 1, y: 0 },
          }}
          className="font-note text-2xl text-dusk"
        >
          3. ayımıza küçük bir not
        </motion.p>
        <motion.h1
          variants={{
            hidden: { opacity: 0, y: 14 },
            visible: { opacity: 1, y: 0 },
          }}
          className="hero-title mt-3 font-serif text-5xl leading-[0.95] text-berry"
        >
          7 Mayıs bizim
          <span className="block text-rosewood">3. ayımız…</span>
        </motion.h1>
      </motion.div>

      <div className="relative mt-8 space-y-5">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: -2 }}
          transition={{ delay: 0.15, duration: 0.55 }}
          className="radius-polaroid ml-auto w-[72%] border border-[#f2e7d8] bg-paper p-3 shadow-polaroid"
        >
          <div className="radius-media relative aspect-[4/5] overflow-hidden bg-[linear-gradient(145deg,#e9cdd4,#f9eee7_54%,#d8c8cf)]">
            {!hasImageError ? (
              <img
                src="/images/photo1.jpg"
                alt="Bizim küçük filmimiz"
                className="h-full w-full object-cover saturate-[0.92] sepia-[0.08]"
                onError={() => setHasImageError(true)}
              />
            ) : null}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,248,241,0.16),transparent_42%)]" />
            <div className="pointer-events-none absolute inset-0 opacity-35 mix-blend-soft-light">
              <div className="h-full w-full bg-grain" />
            </div>
          </div>
          <p className="pt-3 text-center font-note text-2xl text-dusk">
            huzurumsun
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.5 }}
          className="max-w-[17rem] font-body text-[1.06rem] leading-7 text-berry/85"
        >
          Ve ben bu 3 ayı küçük bir sayfaya sığdırmaya çalıştım.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
        className="relative mt-10"
      >
        <button
          type="button"
          onClick={onStart}
          className="radius-pill w-full bg-rosewood px-6 py-4 font-body text-xl text-white shadow-soft transition hover:bg-[#6d3c4f] focus:outline-none focus:ring-2 focus:ring-rosewood/45 font-note"
        >
          Dokun ve anılara geçelim
        </button>
      </motion.div>
    </section>
  );
}

export default IntroScreen;
