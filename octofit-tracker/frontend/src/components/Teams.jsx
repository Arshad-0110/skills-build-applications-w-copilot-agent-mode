import { useEffect, useState } from 'react';

const getBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim();
  return codespaceName ? `https://${codespaceName}-8000.app.github.dev` : 'http://localhost:8000';
};

export default function Teams() {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    const endpoint = '/api/teams/';
    fetch(`${getBaseUrl()}${endpoint}`)
      .then(async (response) => {
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
        const payload = await response.json();
        if (Array.isArray(payload)) {
          setTeams(payload);
          return;
        }
        if (payload?.results) {
          setTeams(payload.results);
          return;
        }
        if (payload?.items) {
          setTeams(payload.items);
          return;
        }
        setTeams([]);
      })
      .catch(() => setTeams([]));
  }, []);

  return (
    <section>
      <h2>Teams</h2>
      <ul>
        {teams.map((team) => (
          <li key={team.id}>{team.name} — {team.members.length} members</li>
        ))}
      </ul>
    </section>
  );
}
