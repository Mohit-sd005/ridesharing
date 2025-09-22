import { useState } from 'react';
import { signup } from '../services/authService';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const nav = useNavigate();
  const [form, setForm] = useState({ fullname: '', email: '', role: 'RIDER', password: '' });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true); setMsg('');
    try {
      await signup(form);
      setMsg('Signup successful. You can login now.');
      setTimeout(() => nav('/login'), 800);
    } catch (e2) {
      setMsg(e2?.response?.data || 'Signup failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <div className="section-title">Create your account</div>
        <form onSubmit={onSubmit} className="grid" style={{ gap: 12 }}>
          <div>
            <div className="label">Full Name</div>
            <input className="input" value={form.fullname} onChange={e => setForm(f => ({ ...f, fullname: e.target.value }))} required />
          </div>
          <div>
            <div className="label">Email</div>
            <input className="input" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
          </div>
          <div>
            <div className="label">Role</div>
            <select className="input" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
              <option value="RIDER">RIDER</option>
              <option value="PASSENGER">PASSENGER</option>
            </select>
          </div>
          <div>
            <div className="label">Password</div>
            <input className="input" type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />
          </div>
          <button className="btn" disabled={loading}>{loading ? 'Creating...' : 'Create account'}</button>
          {msg && <div className="kv">{msg}</div>}
        </form>
      </div>
    </div>
  );
}