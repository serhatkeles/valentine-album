import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import LandingScreen from "./components/LandingScreen";
import TabBar from "./components/TabBar";
import { tabs } from "./data/tabs";

// Nötr host. Önce site-seviyesi açılış (LandingScreen) gösterilir; "İçeri gir"
// sonrası sekmeli yapı açılır. Her sekme kendi temasını tam genişlikte getirir,
// TabBar altta yüzer. Sekmeler mount kalır, aktif olmayan gizlenir (state korunur).
function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeTabId, setActiveTabId] = useState(tabs[0].id);

  return (
    <AnimatePresence mode="wait">
      {!hasEntered ? (
        <LandingScreen key="landing" onEnter={() => setHasEntered(true)} />
      ) : (
        <div key="app" className="relative min-h-screen">
          {tabs.map(({ id, Component }) => (
            <div key={id} className={id === activeTabId ? "block" : "hidden"}>
              <Component isActive={id === activeTabId} />
            </div>
          ))}

          <TabBar
            tabs={tabs}
            activeTabId={activeTabId}
            onSelect={setActiveTabId}
          />
        </div>
      )}
    </AnimatePresence>
  );
}

export default App;
