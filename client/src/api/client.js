const TOKEN_KEY = 'fidaato_admin_token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

export function setToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export async function apiRequest(path, options = {}) {
  const { body, auth: _auth, headers: extraHeaders, ...restOptions } = options;
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(extraHeaders || {}),
  };

  const payload =
    body !== undefined && typeof body !== 'string' && !(body instanceof FormData)
      ? JSON.stringify(body)
      : body;

  const res = await fetch(path.startsWith('/api') ? path : `/api${path}`, {
    ...restOptions,
    headers,
    ...(payload !== undefined ? { body: payload } : {}),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && path.startsWith('/admin')) {
      setToken('');
    }
    const err = new Error(data.message || 'Request failed');
    err.status = res.status;
    err.errors = data.errors;
    err.data = data;
    throw err;
  }

  return data;
}
