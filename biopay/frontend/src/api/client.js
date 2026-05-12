const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:4000';

async function request(path, { method = 'GET', token, body } = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data?.error?.message || 'Unexpected error');
  }
  return data;
}

export const api = {
  register: (payload) => request('/register', { method: 'POST', body: payload }),
  login: (payload) => request('/login', { method: 'POST', body: payload }),
  getBalance: (token) => request('/wallet/balance', { token }),
  sendMoney: (token, payload) => request('/wallet/send', { method: 'POST', token, body: payload }),
  getTransactions: (token) => request('/wallet/transactions', { token }),
  createLoan: (token, payload) => request('/loan/create', { method: 'POST', token, body: payload }),
  acceptLoan: (token, payload) => request('/loan/accept', { method: 'POST', token, body: payload }),
};
