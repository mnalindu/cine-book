const TOKEN_KEY = 'cinebook_token';
export const auth = {
  get token() { return localStorage.getItem(TOKEN_KEY); },
  setToken(value) { if (value) localStorage.setItem(TOKEN_KEY, value); else localStorage.removeItem(TOKEN_KEY); },
};
export async function api(path, options = {}) {
  const response = await fetch(`/api${path}`, {
    ...options,
    headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(auth.token ? { Authorization: `Bearer ${auth.token}` } : {}), ...options.headers },
  });
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try { const error = await response.json(); message = error.detail || error.message || message; } catch { /* no JSON body */ }
    throw new Error(message);
  }
  return response.status === 204 || !response.headers.get('content-type')?.includes('application/json') ? null : response.json();
}
