type VoiceButtonProps = {
  listening: boolean;
  onClick: () => void;
};

function VoiceButton({ listening, onClick }: VoiceButtonProps) {
  return (
    <button
      className={`voice-button ${listening ? "listening" : ""}`}
      onClick={onClick}
      aria-label={listening ? "Stop listening" : "Start listening"}
    >
      <span className="voice-icon">
        🎤
      </span>

      <span className="voice-label">
        {listening ? "Listening..." : "Tap to Speak"}
      </span>
    </button>
  );
}

export default VoiceButton;