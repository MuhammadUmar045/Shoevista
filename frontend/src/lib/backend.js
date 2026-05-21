export const BACKEND_ORIGIN = import.meta.env.VITE_BACKEND_URL ?? 'http://127.0.0.1:8000';

export const productPlaceholder = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">
    <defs>
      <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stop-color="#e2e8f0"/>
        <stop offset="100%" stop-color="#cbd5e1"/>
      </linearGradient>
    </defs>
    <rect width="640" height="480" rx="36" fill="url(#g)"/>
    <path d="M114 308c78 0 116-56 166-56 42 0 69 26 111 26 31 0 53-13 92-13 29 0 44 12 44 34v19H114v-10c0-0.6 0-0.9 0-0.9z" fill="#0f172a" opacity="0.92"/>
    <path d="M164 282c24-34 61-64 112-64 43 0 81 22 110 55" fill="none" stroke="#64748b" stroke-width="20" stroke-linecap="round"/>
    <circle cx="210" cy="324" r="12" fill="#f8fafc"/>
    <circle cx="255" cy="324" r="12" fill="#f8fafc"/>
    <circle cx="300" cy="324" r="12" fill="#f8fafc"/>
  </svg>
`)}`;

export function apiPath(path) {
  if (!path.startsWith('/')) {
    return `/api/${path}`;
  }

  return `/api${path}`;
}

export function backendUrl(path) {
  if (!path) {
    return productPlaceholder;
  }

  if (/^https?:\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }

  return `${BACKEND_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
}

export async function requestJson(path, options = {}) {
  const response = await fetch(apiPath(path), {
    headers: {
      Accept: 'application/json',
      ...(options.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(body || `Request failed with status ${response.status}`);
  }

  return response.json();
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(value ?? 0));
}

export function formatCount(value) {
  return new Intl.NumberFormat('en-IN').format(Number(value ?? 0));
}