import { useEffect, useState } from 'react';
import { fetchTeams } from './ApiService';

type TeamRecord = {
  id: string;
  name: string;
  members: string[];
};

export default function Teams() {
  const [teams, setTeams] = useState<TeamRecord[]>([]);

  useEffect(() => {
    fetchTeams().then(setTeams).catch(() => setTeams([]));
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
