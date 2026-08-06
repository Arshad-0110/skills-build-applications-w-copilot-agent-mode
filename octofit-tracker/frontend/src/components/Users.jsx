import { useEffect, useState } from 'react';
import { fetchUsers } from './ApiService';

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers().then(setUsers).catch(() => setUsers([]));
  }, []);

  return (
    <section>
      <h2>Users</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name} — {user.role} ({user.email})</li>
        ))}
      </ul>
    </section>
  );
}
