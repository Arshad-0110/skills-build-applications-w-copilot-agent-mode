import { useEffect, useState } from 'react';

const getBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim();
  return codespaceName ? `https://${codespaceName}-8000.app.github.dev` : 'http://localhost:8000';
};

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const endpoint = '/api/users/';
    fetch(`${getBaseUrl()}${endpoint}`)
      .then(async (response) => {
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
        const payload = await response.json();
        if (Array.isArray(payload)) {
          setUsers(payload);
          return;
        }
        if (payload?.results) {
          setUsers(payload.results);
          return;
        }
        if (payload?.items) {
          setUsers(payload.items);
          return;
        }
        setUsers([]);
      })
      .catch(() => setUsers([]));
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
