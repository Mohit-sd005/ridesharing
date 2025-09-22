import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { user, logout } = useAuth();
  return (
    <div className="navbar">
      <div className="brand">
        <span>RideShare</span>
        <span className="brand-badge">BETA</span>
      </div>
      <div className="nav-right">
        <Link className="btn secondary" to="/">Home</Link>
        {user ? (
          <>
            <Link className="btn secondary" to="/dashboard">Dashboard</Link>
            <Link className="btn secondary" to="/history">History</Link>
            <button className="btn" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link className="btn" to="/login">Login</Link>
            <Link className="btn secondary" to="/signup">Signup</Link>
          </>
        )}
      </div>
    </div>
  );
}