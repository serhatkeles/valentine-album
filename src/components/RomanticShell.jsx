// "3. Ayımız" sekmesinin romantik teması: arka plan katmanları + ortadaki
// 440px buzlu kapsül. Eskiden App.jsx'te global'di; sekme-başına tema için
// buraya taşındı. Yalnızca AlbumTab bunu kullanır.
const floatingOrbs = [
  "left-[8%] top-[9%] h-24 w-24 bg-white/35",
  "right-[10%] top-[18%] h-28 w-28 bg-petal/45",
  "left-[12%] bottom-[18%] h-20 w-20 bg-plumDust/40",
  "right-[14%] bottom-[10%] h-24 w-24 bg-white/25",
];

function RomanticShell({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7ebe7] px-4 py-6 text-berry sm:px-6">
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
        <div className="relative flex min-h-[calc(100vh-3rem)] min-w-0 flex-col px-5 pb-[calc(5rem+env(safe-area-inset-bottom))] pt-[calc(1.25rem+env(safe-area-inset-top))]">
          {children}
        </div>
      </div>
    </div>
  );
}

export default RomanticShell;
