import { useEffect, useState } from 'react';

const getBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim();
  return codespaceName ? `https://${codespaceName}-8000.app.github.dev` : 'http://localhost:8000';
};

export default function Leaderboard() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const endpoint = '/api/leaderboard/';
    fetch(`${getBaseUrl()}${endpoint}`)
      .then(async (response) => {
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
        const payload = await response.json();
        if (Array.isArray(payload)) {
          setEntries(payload);
          return;
        }
        if (payload?.results) {
          setEntries(payload.results);
          return;
        }
        if (payload?.items) {
          setEntries(payload.items);
          return;
        }
        setEntries([]);
      })
      .catch(() => setEntries([]));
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
