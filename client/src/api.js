//All calls to backend are Here
const API_BASE = 'http://localhost:5000/api';

function getAuthHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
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