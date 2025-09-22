import { api } from './api';

export async function signup(user) {
  // user: { fullname, email, role, password }
  const { data } = await api.post('/auth/signup', user);
  return data; // "User registered successfully!"
}

// Note: backend returns only text. We'll also optionally fetch the user by email if you add the endpoint below.
export async function login(email, password) {
  const { data } = await api.post(`/auth/login?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`);
  return data; // "Login successful!" or error via 401
}

// OPTIONAL: Add this small endpoint in backend to fetch user by email (recommended)
// @GetMapping("/user")
// public ResponseEntity<User> getUserByEmail(@RequestParam String email) {
//     return userService.findByEmail(email).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
// }
export async function getUserByEmail(email) {
  const { data } = await api.get(`/auth/user?email=${encodeURIComponent(email)}`);
  return data; // { id, fullname, email, role }
}