import GameCard from "../components/GameCard";

type GamesScreenProps = {
  onBack: () => void;
  onMemoryGame: () => void;
};

function GamesScreen({ onBack, onMemoryGame }: GamesScreenProps) {
  return (
    <main className="games-screen">
      <button className="back-button" onClick={onBack}>
        ← Home
      </button>

      <div className="games-content">
        <h1>🎮 Games</h1>

        <p className="games-subtitle">
          Choose a game to play
        </p>

        <div className="games-grid">
          <GameCard
            title="Memory Match"
            icon="🧠"
            onClick={onMemoryGame}
          />

          <GameCard
            title="Number Recall"
            icon="🔢"
            onClick={() => {}}
          />
        </div>
      </div>
    </main>
  );
}

export default GamesScreen;