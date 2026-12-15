import { useState } from 'react';
import { Link } from 'react-router';
import { createOrder } from '../api';

export default function Checkout({ cart, onClearCart }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [createdOrder, setCreatedOrder] = useState(null);

  const isLoggedIn = Boolean(localStorage.getItem('token'));

  const totalAmount = cart.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  async function handlePlaceOrder(e) {
    e.preventDefault();
    if (cart.length === 0 || submitting) return;

    try {
      setSubmitting(true);
      setError('');

      // Ασφαλές payload: στέλνουμε ΜΟΝΟ productId και quantity
      const payloadItems = cart.map((item) => ({
        productId: item.productId,
        quantity: Number(item.quantity),
      }));

      const order = await createOrder(payloadItems);
      setCreatedOrder(order);
      onClearCart();
    } catch (err) {
      setError(err.message || 'Αποτυχία καταχώρησης παραγγελίας');
    } finally {
      setSubmitting(false);
    }
  }

  // 1. Αν μόλις ολοκληρώθηκε η παραγγελία
  if (createdOrder) {
    return (
      <div style={{ padding: 16, maxWidth: 640 }}>
        <h2>Η παραγγελία καταχωρήθηκε!</h2>
        <p style={{ color: '#15803d' }}>
          Ευχαριστούμε! Η παραγγελία σου δημιουργήθηκε επιτυχώς και το απόθεμα
          ενημερώθηκε.
        </p>
        {createdOrder._id && (
          <p>
            <strong>Κωδικός παραγγελίας:</strong> {createdOrder._id}
          </p>
        )}
        {typeof createdOrder.totalPrice === 'number' && (
          <p>
            <strong>Τελικό ποσό (server):</strong>{' '}
            {createdOrder.totalPrice.toFixed(2)} €
          </p>
        )}
        <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
          <Link to="/">Επιστροφή στον Κατάλογο</Link>
          <Link to="/orders">Οι Παραγγελίες μου</Link>
        </div>
      </div>
    );
  }

  // 2. Αν το καλάθι είναι άδειο
  if (cart.length === 0) {
    return (
      <div style={{ padding: 16 }}>
        <h2>Checkout</h2>
        <p>Δεν υπάρχουν προϊόντα στο καλάθι για ολοκλήρωση παραγγελίας.</p>
        <Link to="/">Επιστροφή στον Κατάλογο</Link>
      </div>
    );
  }

  // 3. Σύνοψη παραγγελίας & υποβολή
  return (
    <div style={{ padding: 16, maxWidth: 680 }}>
      <h2>Checkout — Σύνοψη Παραγγελίας</h2>

      <div
        style={{
          border: '1px solid #d4d4d8',
          borderRadius: 8,
          padding: 14,
          background: '#fff',
          marginBottom: 16,
        }}
      >
        {cart.map((item) => (
          <div
            key={item.productId}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '6px 0',
              borderBottom: '1px solid #f3f4f6',
            }}
          >
            <span>
              {item.name} × <strong>{item.quantity}</strong>
            </span>
            <span>
              {(Number(item.price) * Number(item.quantity)).toFixed(2)} €
            </span>
          </div>
        ))}

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 12,
            fontSize: 18,
          }}
        >
          <strong>Εκτιμώμενο Σύνολο:</strong>
          <strong>{totalAmount.toFixed(2)} €</strong>
        </div>
      </div>

      {!isLoggedIn && (
        <div
          style={{
            padding: 12,
            borderRadius: 6,
            background: '#fef3c7',
            border: '1px solid #f59e0b',
            marginBottom: 14,
          }}
        >
          Για να ολοκληρώσεις την παραγγελία πρέπει πρώτα να συνδεθείς.{' '}
          <Link to="/login">Μετάβαση στη Σύνδεση</Link>
        </div>
      )}

      {error && (
        <p style={{ color: 'crimson', marginBottom: 12 }}>
          <strong>Σφάλμα:</strong> {error}
        </p>
      )}

      <form onSubmit={handlePlaceOrder} style={{ display: 'flex', gap: 12 }}>
        <Link
          to="/cart"
          style={{
            padding: '10px 14px',
            border: '1px solid #d4d4d8',
            borderRadius: 6,
            textDecoration: 'none',
            color: '#111827',
          }}
        >
          Πίσω στο Καλάθι
        </Link>

        <button
          type="submit"
          disabled={!isLoggedIn || submitting}
          style={{
            padding: '10px 16px',
            borderRadius: 6,
            border: 'none',
            background: !isLoggedIn || submitting ? '#9ca3af' : '#111827',
            color: '#fff',
            cursor: !isLoggedIn || submitting ? 'not-allowed' : 'pointer',
          }}
        >
          {submitting ? 'Καταχώρηση...' : 'Ολοκλήρωση Παραγγελίας'}
        </button>
      </form>
    </div>
  );
}