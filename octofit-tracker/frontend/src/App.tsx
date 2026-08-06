import { Link, Route, Routes } from 'react-router-dom';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';
import './App.css';

function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: 960, margin: '0 auto', padding: '2rem' }}>
      <h1>OctoFit Tracker</h1>
      <p>
        Set <code>VITE_CODESPACE_NAME</code> in <code>.env.local</code> to use the Codespaces API URL, or leave it unset to use localhost.
      </p>
      <nav style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <Link to="/">Home</Link>
        <Link to="/users">Users</Link>
        <Link to="/teams">Teams</Link>
        <Link to="/activities">Activities</Link>
        <Link to="/leaderboard">Leaderboard</Link>
        <Link to="/workouts">Workouts</Link>
      </nav>

      <Routes>
        <Route path="/" element={<section><h2>Dashboard</h2><p>Welcome to OctoFit Tracker.</p></section>} />
        <Route path="/users" element={<Users />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/workouts" element={<Workouts />} />
      </Routes>
    </div>
  );
}

export default App;
