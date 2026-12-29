import { useState } from "react";
import "./index.css";
import Welcome from "./components/Welcome";
import SetupModal from "./components/SetupModal";
import Chat from "./components/Chat";

// Three screens, one piece of state: "welcome" -> "interview".
// The setup popup is just a true/false flag on top of the welcome page.
function App() {
  const [screen, setScreen] = useState("welcome");
  const [showSetup, setShowSetup] = useState(false);
  const [settings, setSettings] = useState({ count: 5, difficulty: "Medium" });

  const begin = (chosen) => {
    setSettings(chosen);
    setShowSetup(false);
    setScreen("interview");
  };

  if (screen === "interview") {
    return <Chat settings={settings} onExit={() => setScreen("welcome")} />;
  }

  return (
    <>
      <Welcome onStart={() => setShowSetup(true)} />
      {showSetup && (
        <SetupModal
          initial={settings}
          onCancel={() => setShowSetup(false)}
          onBegin={begin}
        />
      )}
    </>
  );
}

export default App;
