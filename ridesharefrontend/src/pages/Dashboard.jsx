import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { bookRide, completeRide, deleteRide, getAllRides, getOpenRides, postRide, updateRide } from '../services/rideService';
import RideCard from '../components/RideCard';

export default function Dashboard() {
  const { user } = useAuth();
  const isRider = user?.role === 'RIDER';
  const isPassenger = user?.role === 'PASSENGER';

  const [rides, setRides] = useState([]);
  const [openRides, setOpenRides] = useState([]);
  const [form, setForm] = useState({ startLocation: '', destination: '' });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  async function refresh() {
    const [all, open] = await Promise.all([getAllRides(), getOpenRides()]);
    setRides(all);
    setOpenRides(open);
  }

  useEffect(() => {
    refresh().catch(console.error);
  }, []);

  const myRides = useMemo(() => rides.filter(r => r.rider?.id === user?.id), [rides, user]);
  const myBookings = useMemo(() => rides.filter(r => r.passenger?.id === user?.id), [rides, user]);

  async function onPostRide(e) {
    e.preventDefault();
    if (!user?.id) return setMsg('Missing user id. Add /auth/user endpoint or set TEMP id in login.');
    setLoading(true); setMsg('');
    try {
      await postRide(user.id, form);
      setForm({ startLocation: '', destination: '' });
      await refresh();
      setMsg('Ride posted.');
    } catch (e2) {
      setMsg(e2?.response?.data || 'Failed to post ride');
    } finally { setLoading(false); }
  }

  async function onBook(rideId) {
    if (!user?.id) return setMsg('Missing user id.');
    setLoading(true); setMsg('');
    try {
      await bookRide(rideId, user.id);
      await refresh();
      setMsg('Ride booked.');
    } catch (e2) { setMsg(e2?.response?.data || 'Failed to book ride'); } finally { setLoading(false); }
  }

  async function onComplete(rideId) {
    setLoading(true); setMsg('');
    try {
      await completeRide(rideId);
      await refresh();
      setMsg('Ride completed.');
    } catch (e2) { setMsg(e2?.response?.data || 'Failed to complete ride'); } finally { setLoading(false); }
  }

  async function onUpdate(ride) {
    const startLocation = prompt('New start location', ride.startLocation);
    const destination = prompt('New destination', ride.destination);
    if (!startLocation || !destination) return;
    setLoading(true); setMsg('');
    try {
      await updateRide(ride.id, user.id, { startLocation, destination });
      await refresh();
      setMsg('Ride updated.');
    } catch (e2) { setMsg(e2?.response?.data || 'Failed to update ride'); } finally { setLoading(false); }
  }

  async function onDelete(rideId) {
    if (!confirm('Delete this ride?')) return;
    setLoading(true); setMsg('');
    try {
      await deleteRide(rideId, user.id);
      await refresh();
      setMsg('Ride deleted.');
    } catch (e2) { setMsg(e2?.response?.data || 'Failed to delete ride'); } finally { setLoading(false); }
  }

  return (
    <div className="container">
      {msg && <div className="kv">{msg}</div>}
      {isRider && (
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="section-title">Post a ride</div>
          <form onSubmit={onPostRide} className="grid cols-3">
            <input className="input" placeholder="Start location" value={form.startLocation} onChange={e => setForm(f => ({ ...f, startLocation: e.target.value }))} required />
            <input className="input" placeholder="Destination" value={form.destination} onChange={e => setForm(f => ({ ...f, destination: e.target.value }))} required />
            <button className="btn" disabled={loading}>{loading ? 'Posting...' : 'Post'}</button>
          </form>
        </div>
      )}

      <div className="grid cols-2">
        <div className="card">
          <div className="section-title">{isPassenger ? 'Available rides' : 'Open rides'}</div>
          <div className="list">
            {openRides.map(r => (
              <RideCard key={r.id} ride={r} actions={
                isPassenger ? (
                  <div className="row">
                    <button className="btn" onClick={() => onBook(r.id)} disabled={loading}>Book</button>
                  </div>
                ) : null
              } />
            ))}
            {openRides.length === 0 && <div className="kv">No open rides.</div>}
          </div>
        </div>

        <div className="card">
          <div className="section-title">{isRider ? 'My rides' : 'My bookings'}</div>
          <div className="list">
            {(isRider ? myRides : myBookings).map(r => (
              <RideCard key={r.id} ride={r} actions={
                isRider && r.status === 'OPEN' ? (
                  <div className="row" style={{ gap: 8 }}>
                    <button className="btn" onClick={() => onUpdate(r)} disabled={loading}>Edit</button>
                    <button className="btn danger" onClick={() => onDelete(r.id)} disabled={loading}>Delete</button>
                    {r.passenger && <button className="btn" onClick={() => onComplete(r.id)} disabled={loading}>Complete</button>}
                  </div>
                ) : isRider && r.status === 'BOOKED' ? (
                  <button className="btn" onClick={() => onComplete(r.id)} disabled={loading}>Complete</button>
                ) : null
              } />
            ))}
            {(isRider ? myRides : myBookings).length === 0 && <div className="kv">Nothing here yet.</div>}
          </div>
        </div>
      </div>
    </div>
  );
}