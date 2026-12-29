export async function request(path, options) {
  const response = await fetch(`/api${path}`, options).catch(() => null);
  if (!response) throw new Error('Cannot reach the server');
  if (response.status === 204) return null;

  const body = await response.json().catch(() => null);
  if (!response.ok || !body) throw new Error(body?.error ?? 'Server is not responding');
  return body;
}
