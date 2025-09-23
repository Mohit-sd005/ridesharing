import { useState } from 'react';
import { login, getUserByEmail } from '../services/authService';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const nav = useNavigate();
  const { setUser } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // TEMP fallback if you do not add /auth/user endpoint:
  const [fallbackRole, setFallbackRole] = useState('RIDER');
  const [fallbackId, setFallbackId] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true); setMsg('');
    try {
      await login(email, password);
      // Preferred: fetch user by email to get id/role
      try {
        const user = await getUserByEmail(email);
        setUser(user);
      } catch {
        // TEMP: use manual role/id if endpoint not added
        setUser({ id: Number(fallbackId), email, role: fallbackRole, fullname: email });
      }
      nav('/dashboard');
    } catch (e2) {
      setMsg(e2?.response?.data || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <div className="section-title">Sign in</div>
        <form onSubmit={onSubmit} className="grid" style={{ gap: 12 }}>
          <div>
            <div className="label">Email</div>
            <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div>
            <div className="label">Password</div>
            <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          {/* <div className="kv">If user lookup endpoint isn’t added, set role and your numeric userId below.</div> */}
          <div className="grid cols-2">
            <select className="input" value={fallbackRole} onChange={e => setFallbackRole(e.target.value)}>
              <option value="RIDER">RIDER</option>
              <option value="PASSENGER">PASSENGER</option>
            </select>
            <input className="input" placeholder="User ID (TEMP)" value={fallbackId} onChange={e => setFallbackId(e.target.value)} />
          </div>
          <button className="btn" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
          {msg && <div className="kv">{msg}</div>}
        </form>
      </div>
    </div>
  );
}