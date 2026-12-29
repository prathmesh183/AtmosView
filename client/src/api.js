import { clearToken, getToken } from './session.js';

export async function request(path, options = {}) {
  const token = getToken();
  const headers = { ...options.headers, ...(token && { Authorization: `Bearer ${token}` }) };
  const response = await fetch(`/api${path}`, { ...options, headers }).catch(() => null);
  if (!response) throw new Error('Cannot reach the server');
  if (response.status === 204) return null;

  const body = await response.json().catch(() => null);
  if (response.status === 401 && token) {
    clearToken();
    window.dispatchEvent(new Event('session-expired'));
  }
  if (!response.ok || !body) throw new Error(body?.error ?? 'Server is not responding');
  return body;
}
