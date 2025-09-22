export default function RideCard({ ride, actions }) {
  const status = (ride.status || '').toLowerCase();
  return (
    <div className="list-item">
      <div className="row between">
        <div>
          <div className="section-title">{ride.startLocation} → {ride.destination}</div>
          <div className="kv">Ride ID: {ride.id}</div>
        </div>
        <div className={`badge ${status}`}>{ride.status}</div>
      </div>
      {ride.rider && (
        <div className="kv">Rider: {ride.rider.fullname} ({ride.rider.email})</div>
      )}
      {ride.passenger && (
        <div className="kv">Passenger: {ride.passenger.fullname} ({ride.passenger.email})</div>
      )}
      {actions}
    </div>
  );
}