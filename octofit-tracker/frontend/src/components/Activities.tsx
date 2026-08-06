import { useEffect, useState } from 'react';
import { fetchActivities } from './ApiService';

type ActivityRecord = {
  id: string;
  userId: string;
  type: string;
  duration: number;
  date: string;
};

export default function Activities() {
  const [activities, setActivities] = useState<ActivityRecord[]>([]);

  useEffect(() => {
    fetchActivities().then(setActivities).catch(() => setActivities([]));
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
