// frontend/src/App.jsx

import { useEffect, useState } from "react";
import Leaderboard from "./components/Leaderboard";

function App() {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/rankings")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch(() => setError("Failed to fetch data"));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>♻️ Recycling Candidate Ranking</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <Leaderboard data={data} />
    </div>
  );
}

export default App;
