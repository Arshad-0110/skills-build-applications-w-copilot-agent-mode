import { useEffect, useState } from 'react';
import { fetchWorkouts } from './ApiService';

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    fetchWorkouts().then(setWorkouts).catch(() => setWorkouts([]));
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
