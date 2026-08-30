import { useState } from "react";

import HomeScreen from "./screens/HomeScreen";
import GamesScreen from "./screens/GamesScreen";
import GameScreen from "./screens/GameScreen";
import VoiceScreen from "./screens/VoiceScreen";

type Screen =
  | "home"
  | "games"
  | "memory-game"
  | "voice";

function App() {
  const [screen, setScreen] = useState<Screen>("home");

  if (screen === "games") {
    return (
      <GamesScreen
        onBack={() => setScreen("home")}
        onMemoryGame={() => setScreen("memory-game")}
      />
    );
  }

  if (screen === "memory-game") {
    return (
      <GameScreen
        onBack={() => setScreen("games")}
      />
    );
  }

  if (screen === "voice") {
    return (
      <VoiceScreen
        onBack={() => setScreen("home")}
      />
    );
  }

  return (
    <HomeScreen
      onGames={() => setScreen("games")}
      onVoice={() => setScreen("voice")}
    />
  );
}

export default App;