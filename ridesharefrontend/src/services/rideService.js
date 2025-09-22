import { api } from './api';

export async function postRide(riderId, ride) {
  // ride: { startLocation, destination }
  const { data } = await api.post(`/rides/post/${riderId}`, ride);
  return data;
}

export async function bookRide(rideId, passengerId) {
  const { data } = await api.post(`/rides/book/${rideId}/${passengerId}`);
  return data; // may be null if not OPEN
}

export async function getOpenRides() {
  const { data } = await api.get('/rides/open');
  return data;
}

export async function getAllRides() {
  const { data } = await api.get('/rides/all');
  return data;
}

export async function completeRide(rideId) {
  const { data } = await api.put(`/rides/complete/${rideId}`);
  return data;
}

export async function updateRide(rideId, riderId, updated) {
  const { data } = await api.put(`/rides/update/${rideId}/${riderId}`, updated);
  return data;
}

export async function deleteRide(rideId, riderId) {
  const { data } = await api.delete(`/rides/delete/${rideId}/${riderId}`);
  return data;
}