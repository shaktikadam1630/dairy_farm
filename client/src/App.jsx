import { Routes, Route, Navigate, Link, useNavigate, useLocation } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import CattleList from './pages/CattleList';
import CattleAdd from './pages/CattleAdd';
import RationCalculator from './pages/RationCalculator';
import Forum from './pages/Forum';
import Reports from './pages/Reports';

function App() {
  const token = localStorage.getItem('farmToken');
  const auth = Boolean(token);
  const navigate = useNavigate();
  const location = useLocation();
  const hideShell = location.pathname === '/login' || location.pathname === '/register';

  const logout = () => {
    localStorage.removeItem('farmToken');
    navigate('/login');
  };

  return (
    <div className="app-shell">
      {!hideShell && (
        <aside className="sidebar">
          <div className="brand-block">
            <div className="brand-logo">🐄</div>
            <div>
              <h1>Dairy Farm Care</h1>
              <p>Manage cattle, nutrition, and farmer community in one app.</p>
            </div>
          </div>
          <nav className="sidebar-nav">
            <Link to="/">Dashboard</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/cattle">My Cattle</Link>
            <Link to="/cattle/add">Register Cattle</Link>
            <Link to="/ration">Ration Calculator</Link>
            <Link to="/forum">Forum</Link>
            <Link to="/reports">Reports</Link>
            {!auth ? (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            ) : (
              <button className="nav-button" type="button" onClick={logout}>Logout</button>
            )}
          </nav>
        </aside>
      )}

      <main className={hideShell ? 'main-content full-page' : 'main-content'}>
        <Routes>
          <Route path="/" element={auth ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/register" element={auth ? <Navigate to="/dashboard" /> : <Register />} />
          <Route path="/login" element={auth ? <Navigate to="/dashboard" /> : <Login />} />
          <Route path="/dashboard" element={auth ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/profile" element={auth ? <Profile /> : <Navigate to="/login" />} />
          <Route path="/cattle" element={auth ? <CattleList /> : <Navigate to="/login" />} />
          <Route path="/cattle/add" element={auth ? <CattleAdd /> : <Navigate to="/login" />} />
          <Route path="/ration" element={auth ? <RationCalculator /> : <Navigate to="/login" />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/reports" element={auth ? <Reports /> : <Navigate to="/login" />} />
          <Route path="*" element={<Navigate to={auth ? '/dashboard' : '/login'} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
