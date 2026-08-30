type LargeButtonProps = {
  label: string;
  icon: string;
  onClick: () => void;
};

function LargeButton({ label, icon, onClick }: LargeButtonProps) {
  return (
    <button className="large-button" onClick={onClick}>
      <span className="button-icon">{icon}</span>

      <span className="button-label">
        {label}
      </span>

      <span className="button-arrow">
        →
      </span>
    </button>
  );
}

export default LargeButton;