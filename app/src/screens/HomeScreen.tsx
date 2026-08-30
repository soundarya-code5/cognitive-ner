import LargeButton from "../components/LargeButton";

type HomeScreenProps = {
  onGames: () => void;
  onVoice: () => void;
};

function HomeScreen({ onGames, onVoice }: HomeScreenProps) {
  return (
    <main className="home-screen">
      <div className="home-content">

        <header className="home-header">
          <div className="app-icon">🧠</div>

          <div>
            <h1>Cognitive NER</h1>
            <p className="welcome-text">
              Welcome! What would you like to do?
            </p>
          </div>
        </header>

        <section className="home-actions">
          <LargeButton
            label="Games"
            icon="🎮"
            onClick={onGames}
          />

          <LargeButton
            label="Voice"
            icon="🎤"
            onClick={onVoice}
          />
        </section>

        <p className="help-text">
          Choose an option above
        </p>

      </div>
    </main>
  );
}

export default HomeScreen;