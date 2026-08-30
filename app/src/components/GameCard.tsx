type GameCardProps = {
  title: string;
  icon: string;
  onClick: () => void;
};

function GameCard({ title, icon, onClick }: GameCardProps) {
  return (
    <button className="game-card" onClick={onClick}>
      <span className="game-icon">{icon}</span>

      <span className="game-title">
        {title}
      </span>

      <span className="game-arrow">
        →
      </span>
    </button>
  );
}

export default GameCard;