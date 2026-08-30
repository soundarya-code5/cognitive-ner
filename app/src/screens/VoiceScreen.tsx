import { useState } from "react";
import VoiceButton from "../components/VoiceButton";

type VoiceScreenProps = {
  onBack: () => void;
};

function VoiceScreen({ onBack }: VoiceScreenProps) {
  const [listening, setListening] = useState(false);

  const handleVoice = () => {
    setListening((current) => !current);
  };

  return (
    <main className="voice-screen">
      <button className="back-button" onClick={onBack}>
        ← Home
      </button>

      <div className="voice-content">
        <h1>🎤 Voice Assistant</h1>

        <p className="voice-instruction">
          Speak when you are ready
        </p>

        <VoiceButton
          listening={listening}
          onClick={handleVoice}
        />

        <div
          className={`voice-status ${
            listening ? "active" : ""
          }`}
        >
          {listening
            ? "I'm listening..."
            : "Tap the microphone to speak"}
        </div>

        {listening && (
          <button
            className="stop-button"
            onClick={() => setListening(false)}
          >
            Stop
          </button>
        )}
      </div>
    </main>
  );
}

export default VoiceScreen;