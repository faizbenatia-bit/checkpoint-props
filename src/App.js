
import PlayerList from "./components/PlayerList";

function App() {
  return (
    <div>

      <h1
        style={{
          textAlign: "center",
          margin: "20px",
        }}
      >
        Liste des Joueurs
      </h1>

      <PlayerList />

    </div>
  );
}

export default App;