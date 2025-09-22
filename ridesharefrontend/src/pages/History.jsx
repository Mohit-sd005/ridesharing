import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getAllRides } from '../services/rideService';
import RideCard from '../components/RideCard';

export default function History() {
  const { user } = useAuth();
  const [rides, setRides] = useState([]);

  useEffect(() => {
    getAllRides().then(setRides).catch(console.error);
  }, []);

  const completedForMe = useMemo(() => {
    if (!user) return [];
    return rides.filter(r =>
      r.status === 'COMPLETED' && (r.rider?.id === user.id || r.passenger?.id === user.id)
    );
  }, [rides, user]);

  return (
    <div className="container">
      <div className="card">
        <div className="section-title">Your completed rides</div>
        <div className="list">
          {completedForMe.map(r => <RideCard key={r.id} ride={r} />)}
          {completedForMe.length === 0 && <div className="kv">No completed rides yet.</div>}
        </div>
      </div>
    </div>
  );
}