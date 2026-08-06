const getBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim();
  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }

  return 'http://localhost:8000';
};

const normalizeResponse = async <T>(endpoint: string): Promise<T[]> => {
  const baseUrl = getBaseUrl();
  const response = await fetch(`${baseUrl}${endpoint}`);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const payload = await response.json();

  if (Array.isArray(payload)) {
    return payload as T[];
  }

  if (payload && typeof payload === 'object') {
    const candidate = (payload as Record<string, unknown>).results ?? (payload as Record<string, unknown>).items ?? (payload as Record<string, unknown>).data;
    if (Array.isArray(candidate)) {
      return candidate as T[];
    }
  }

  return [];
};

export const fetchUsers = () => normalizeResponse<{ id: string; name: string; email: string; role: string }>('/api/users/');
export const fetchTeams = () => normalizeResponse<{ id: string; name: string; members: string[] }>('/api/teams/');
export const fetchActivities = () => normalizeResponse<{ id: string; userId: string; type: string; duration: number; date: string }>('/api/activities/');
export const fetchLeaderboard = () => normalizeResponse<{ userId: string; name: string; score: number }>('/api/leaderboard/');
export const fetchWorkouts = () => normalizeResponse<{ id: string; title: string; difficulty: string; duration: number }>('/api/workouts/');
