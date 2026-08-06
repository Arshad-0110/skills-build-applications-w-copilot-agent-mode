import { useEffect, useState } from 'react';
import { fetchLeaderboard } from './ApiService';

export default function Leaderboard() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    fetchLeaderboard().then(setEntries).catch(() => setEntries([]));
  }, []);

  return (
    <section>
      <h2>Leaderboard</h2>
      <ol>
        {entries.map((entry) => (
          <li key={entry.userId}>{entry.name} — {entry.score} pts</li>
        ))}
      </ol>
    </section>
  );
}
