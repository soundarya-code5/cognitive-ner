import { useState } from "react";

type GameScreenProps = {
  onBack: () => void;
};

const sequence = ["🍎", "⭐", "🌸"];

function GameScreen({ onBack }: GameScreenProps) {
  const [started, setStarted] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [result, setResult] = useState("");

  const handleSelect = (item: string) => {
    if (!started) return;

    const newSelection = [...selected, item];

    setSelected(newSelection);

    if (newSelection.length === sequence.length) {
      const correct = newSelection.every(
        (value, index) => value === sequence[index]
      );

      setResult(
        correct
          ? "🎉 Excellent!"
          : "Try again!"
      );
    }
  };

  const startGame = () => {
    setStarted(true);
    setSelected([]);
    setResult("");
  };

  return (
    <main className="game-screen">
      <button className="back-button" onClick={onBack}>
        ← Games
      </button>

      <div className="game-content">
        <h1>🧠 Memory Match</h1>

        {!started ? (
          <>
            <p className="game-instruction">
              Remember this sequence:
            </p>

            <div className="sequence">
              {sequence.map((item) => (
                <span key={item}>
                  {item}
                </span>
              ))}
            </div>

            <button
              className="start-button"
              onClick={startGame}
            >
              Start Game
            </button>
          </>
        ) : (
          <>
            <p className="game-instruction">
              Tap the items in the same order
            </p>

            <div className="game-options">
              {["⭐", "🌸", "🍎"].map((item) => (
                <button
                  key={item}
                  className="game-option"
                  onClick={() => handleSelect(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            {result && (
              <div className="game-result">
                <p>{result}</p>

                <button
                  className="start-button"
                  onClick={startGame}
                >
                  Play Again
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export default GameScreen;