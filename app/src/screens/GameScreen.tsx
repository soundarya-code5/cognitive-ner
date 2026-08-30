import { useState } from "react";

type GameScreenProps = {
  onBack: () => void;
};

const items = ["🍎", "⭐", "🌸"];

function GameScreen({ onBack }: GameScreenProps) {
  const [started, setStarted] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);

  const startGame = () => {
    setStarted(true);
    setSelected([]);
    setFinished(false);
    setScore(0);
  };

  const handleSelect = (item: string) => {
    if (selected.length >= items.length) return;

    const next = [...selected, item];
    setSelected(next);

    if (next.length === items.length) {
      const correct = next.every(
        (value, index) => value === items[index]
      );

      setScore(correct ? 1 : 0);
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <main className="game-screen">
        <div className="game-content">
          <h1>{score === 1 ? "🎉 Great Job!" : "🌱 Good Try!"}</h1>

          <p className="game-result-text">
            {score === 1
              ? "You remembered the sequence correctly."
              : "Let's try the sequence again."}
          </p>

          <p className="score-text">
            Score: {score} / 1
          </p>

          <div className="result-actions">
            <button className="start-button" onClick={startGame}>
              🔄 Play Again
            </button>

            <button className="secondary-button" onClick={onBack}>
              ← Back to Games
            </button>
          </div>
        </div>
      </main>
    );
  }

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
              Remember these items in order.
            </p>

            <div className="sequence">
              {items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <button className="start-button" onClick={startGame}>
              ▶ Start Game
            </button>
          </>
        ) : (
          <>
            <p className="game-instruction">
              Tap them in the same order.
            </p>

            <p className="round-text">
              {selected.length + 1} of {items.length}
            </p>

            <div className="game-options">
              {["⭐", "🌸", "🍎"].map((item) => (
                <button
                  key={item}
                  className="game-option"
                  onClick={() => handleSelect(item)}
                  disabled={selected.includes(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default GameScreen;