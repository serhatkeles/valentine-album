// Ekranın altında yüzen, tema-nötr sekme çubuğu. Hem açık romantik zeminde
// hem de nötr photobook zemininde okunur (yarı-saydam cam + ince kenar).
// Sekmeler src/data/tabs.jsx'ten gelir.
function TabBar({ tabs, activeTabId, onSelect }) {
  return (
    <nav
      aria-label="Bölümler"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
    >
      <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/60 bg-white/70 p-1 shadow-[0_12px_40px_rgba(60,50,55,0.18)] backdrop-blur-xl">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;

          return (
            <button
              key={tab.id}
              type="button"
              aria-current={isActive ? "page" : undefined}
              onClick={() => onSelect(tab.id)}
              className={`flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition focus:outline-none focus:ring-2 focus:ring-rosewood/40 ${
                isActive
                  ? "bg-berry text-white shadow-soft"
                  : "text-berry/55 hover:text-berry"
              }`}
            >
              <span>{tab.icon}</span>
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default TabBar;
