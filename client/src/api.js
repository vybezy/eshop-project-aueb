// connector between client(react) and server
const API_BASE = '/api';

function getAuthHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// --- Register ---
export async function register(user) {

    const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user), // turns JS obj into JSON text to go into req body
    });

    const data = await res.json(); // reads res body

    if (!res.ok) { // res.ok = true (200,201)
        throw new Error(data.message);
    }

    return data;
}

// --- Register ---
export async function login(user) {

    const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user),
    });

    const data = await res.json(); // reads res body

    if (!res.ok) { // res.ok = true (200,201)
        throw new Error(data.message);
    }

    return data;
}

// --- Products ---
export async function fetchProducts() {
  const res = await fetch(`${API_BASE}/products`);
  if (!res.ok) {
    throw new Error('Αποτυχία φόρτωσης προϊόντων');
  }
  return res.json();
}

// --- Orders ---
export async function createOrder(items) {
  // items: [{ productId, quantity }, ...] — στέλνουμε ΜΟΝΟ productId και quantity
  const res = await fetch(`${API_BASE}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify({ items }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || 'Αποτυχία δημιουργίας παραγγελίας');
  }
  return data;
}

export async function fetchMyOrders() {
  const res = await fetch(`${API_BASE}/orders/my`, {
    headers: {
      ...getAuthHeaders(),
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || 'Αποτυχία φόρτωσης παραγγελιών');
  }
  return data;
}