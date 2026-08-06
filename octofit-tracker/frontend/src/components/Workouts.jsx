import { useEffect, useState } from 'react';

const getBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim();
  return codespaceName ? `https://${codespaceName}-8000.app.github.dev` : 'http://localhost:8000';
};

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    const endpoint = '/api/workouts/';
    fetch(`${getBaseUrl()}${endpoint}`)
      .then(async (response) => {
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
        const payload = await response.json();
        if (Array.isArray(payload)) {
          setWorkouts(payload);
          return;
        }
        if (payload?.results) {
          setWorkouts(payload.results);
          return;
        }
        if (payload?.items) {
          setWorkouts(payload.items);
          return;
        }
        setWorkouts([]);
      })
      .catch(() => setWorkouts([]));
  }, []);

  return (
    <section>
      <h2>Workouts</h2>
      <ul>
        {workouts.map((workout) => (
          <li key={workout.id}>{workout.title} — {workout.difficulty} ({workout.duration} min)</li>
        ))}
      </ul>
    </section>
  );
}
