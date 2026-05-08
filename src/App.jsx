import { useState } from "react";
import Toolbar from "./components/Toolbar";
import CanvasBoard from "./components/CanvasBoard";

const DEFAULT_SETTINGS = {
  color: "#1f2937",
  size: 6,
  tool: "brush",
};

function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [clearSignal, setClearSignal] = useState(0);
  const [saveSignal, setSaveSignal] = useState(0);
  const [isToolbarMinimized, setIsToolbarMinimized] = useState(false);

  const handleSettingsChange = (partialSettings) => {
    setSettings((currentSettings) => ({
      ...currentSettings,
      ...partialSettings,
    }));
  };

  const handleClearBoard = () => {
    setClearSignal((currentSignal) => currentSignal + 1);
  };

  const handleSaveBoard = () => {
    setSaveSignal((currentSignal) => currentSignal + 1);
  };

  const handleToggleToolbar = () => {
    setIsToolbarMinimized((currentValue) => !currentValue);
  };

  return (
    <main className="app-shell">
      <section
        className={`board-layout ${isToolbarMinimized ? "is-toolbar-minimized" : ""}`}
      >
        <Toolbar
          color={settings.color}
          size={settings.size}
          tool={settings.tool}
          onChange={handleSettingsChange}
          onClear={handleClearBoard}
          onSave={handleSaveBoard}
          isMinimized={isToolbarMinimized}
          onToggleMinimize={handleToggleToolbar}
        />
        <CanvasBoard
          color={settings.color}
          size={settings.size}
          tool={settings.tool}
          clearSignal={clearSignal}
          saveSignal={saveSignal}
        />
      </section>
    </main>
  );
}

export default App;
