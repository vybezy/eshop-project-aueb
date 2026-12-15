import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { fetchMyOrders } from '../api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isLoggedIn = Boolean(localStorage.getItem('token'));

  useEffect(() => {
    if (!isLoggedIn) {
      setLoading(false);
      return;
    }

    let active = true;

    async function loadOrders() {
      try {
        setLoading(true);
        setError('');
        const data = await fetchMyOrders();
        const list = Array.isArray(data) ? data : data.orders || [];
        if (active) {
          setOrders(list);
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Αποτυχία φόρτωσης παραγγελιών');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadOrders();
    return () => {
      active = false;
    };
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <div style={{ padding: 16 }}>
        <h2>Οι Παραγγελίες μου</h2>
        <p>Πρέπει να συνδεθείς για να δεις τις παραγγελίες σου.</p>
        <Link to="/login">Μετάβαση στη Σύνδεση</Link>
      </div>
    );
  }

  if (loading) return <p style={{ padding: 16 }}>Φόρτωση παραγγελιών...</p>;
  if (error) {
    return (
      <div style={{ padding: 16 }}>
        <h2>Οι Παραγγελίες μου</h2>
        <p style={{ color: 'crimson' }}>{error}</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 16, maxWidth: 820 }}>
      <h2>Οι Παραγγελίες μου</h2>

      {orders.length === 0 ? (
        <div>
          <p>Δεν έχεις κάνει ακόμα κάποια παραγγελία.</p>
          <Link to="/">Πήγαινε στον Κατάλογο</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {orders.map((order) => {
            const orderItems = Array.isArray(order.items) ? order.items : [];

            return (
              <div
                key={order._id}
                style={{
                  border: '1px solid #d4d4d8',
                  borderRadius: 8,
                  padding: 14,
                  background: '#fff',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginBottom: 8,
                  }}
                >
                  <strong>Παραγγελία #{order._id}</strong>
                  {order.createdAt && (
                    <span style={{ fontSize: 13, color: '#666' }}>
                      {new Date(order.createdAt).toLocaleString('el-GR')}
                    </span>
                  )}
                </div>

                {order.status && (
                  <div style={{ fontSize: 13, color: '#444', marginBottom: 8 }}>
                    Κατάσταση: <strong>{order.status}</strong>
                  </div>
                )}

                {orderItems.length > 0 && (
                  <ul style={{ margin: '0 0 10px', paddingLeft: 20 }}>
                    {orderItems.map((item, idx) => (
                      <li key={item._id || item.product || idx}>
                        {item.name} × <strong>{item.quantity}</strong>{' '}
                        ({Number(item.price).toFixed(2)} € / τεμ.)
                      </li>
                    ))}
                  </ul>
                )}

                {typeof order.totalPrice === 'number' && (
                  <div style={{ textAlign: 'right', fontSize: 16 }}>
                    Σύνολο: <strong>{order.totalPrice.toFixed(2)} €</strong>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}