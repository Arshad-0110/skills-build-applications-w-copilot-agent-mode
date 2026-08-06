import { useEffect, useState } from 'react';

const getBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim();
  return codespaceName ? `https://${codespaceName}-8000.app.github.dev` : 'http://localhost:8000';
};

export default function Activities() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const endpoint = '/api/activities/';
    fetch(`${getBaseUrl()}${endpoint}`)
      .then(async (response) => {
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
        const payload = await response.json();
        if (Array.isArray(payload)) {
          setActivities(payload);
          return;
        }
        if (payload?.results) {
          setActivities(payload.results);
          return;
        }
        if (payload?.items) {
          setActivities(payload.items);
          return;
        }
        setActivities([]);
      })
      .catch(() => setActivities([]));
  }, []);

  return (
    <section>
      <h2>Activities</h2>
      <ul>
        {activities.map((activity) => (
          <li key={activity.id}>{activity.date} — {activity.type} ({activity.duration} min)</li>
        ))}
      </ul>
    </section>
  );
}
