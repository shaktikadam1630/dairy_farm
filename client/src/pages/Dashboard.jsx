import { Link } from 'react-router-dom';

export default function Dashboard() {
  const token = localStorage.getItem('farmToken');

  if (!token) {
    return (
      <div className="page">
        <div className="section-card">
          <h2>Access your farm dashboard</h2>
          <p className="caption">Please login to continue managing your cattle and nutrition reports.</p>
          <Link to="/login" className="secondary">Go to Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="section-card">
        <div className="section-title">
          <div>
            <h2>Dashboard</h2>
            <p className="caption">Quick access to farm management tools for cattle registration, ration planning, and community support.</p>
          </div>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Track health</h3>
            <p>Monitor each animal with health logs.</p>
          </div>
          <div className="stat-card">
            <h3>Plan feed</h3>
            <p>Balance rations from your current formula.</p>
          </div>
          <div className="stat-card">
            <h3>Share & learn</h3>
            <p>Join the forum to connect with dairy farmers.</p>
          </div>
        </div>
        <div className="topnav">
          <Link to="/cattle">Cattle List</Link>
          <Link to="/cattle/add">Register Cattle</Link>
          <Link to="/ration">Ration Calculator</Link>
          <Link to="/forum">Community</Link>
          <Link to="/reports">Reports</Link>
        </div>
      </div>
    </div>
  );
}
