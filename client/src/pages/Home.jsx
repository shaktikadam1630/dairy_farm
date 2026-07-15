import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page">
      <div className="section-card">
        <div className="section-title">
          <div>
            <h2>Welcome to Dairy Care</h2>
            <p className="caption">Manage your herd with smart health tracking, ration balancing, and farmer community tools — all in one modern dashboard.</p>
          </div>
          <div>
            <Link to="/register" className="secondary">Join Now</Link>
          </div>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Easy cattle registration</h3>
            <p>Unique tag-based tracking for every animal.</p>
          </div>
          <div className="stat-card">
            <h3>Balanced rations</h3>
            <p>Use your formula to calculate feed and water requirements instantly.</p>
          </div>
          <div className="stat-card">
            <h3>Community forum</h3>
            <p>Connect with other farmers and ask for help.</p>
          </div>
        </div>
      </div>
      <div className="section-card">
        <h2>Start managing your farm today</h2>
        <p className="caption">The portal is built for dairy farmers who need a clear, friendly interface for cattle health, ration planning, and reports.</p>
        <div className="topnav">
          <Link to="/dashboard">Open Dashboard</Link>
          <Link to="/ration">Nutrition Calculator</Link>
          <Link to="/forum">Forum</Link>
        </div>
      </div>
    </div>
  );
}
