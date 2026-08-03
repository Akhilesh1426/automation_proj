const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = Array.isArray(body.detail)
      ? body.detail.map((item) => item.msg).join(', ')
      : body.detail;
    throw new Error(detail || 'Something went wrong. Please try again.');
  }
  return body;
}

export const createNovaSession = () => request('/new-session', { method: 'POST' });

export const answerNovaQuestion = (payload) => request('/nova/answer', {
  method: 'POST',
  body: JSON.stringify(payload),
});

export const bookConsultation = (payload) => request('/leads/book', {
  method: 'POST',
  body: JSON.stringify(payload),
});
