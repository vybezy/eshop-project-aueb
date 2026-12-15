import { Link } from 'react-router';

export default function Cart({ cart, onUpdateQty, onRemoveItem, onClearCart }) {
  const totalAmount = cart.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  if (cart.length === 0) {
    return (
      <div style={{ padding: 16 }}>
        <h2>Το Καλάθι μου</h2>
        <p>Το καλάθι σου είναι άδειο.</p>
        <Link to="/">Επιστροφή στον Κατάλογο</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: 16, maxWidth: 820 }}>
      <h2>Το Καλάθι μου</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {cart.map((item) => (
          <div
            key={item.productId}
            style={{
              border: '1px solid #d4d4d8',
              borderRadius: 8,
              padding: 12,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              flexWrap: 'wrap',
              background: '#fff',
            }}
          >
            <div>
              <strong>{item.name}</strong>
              <div style={{ fontSize: 14, color: '#555' }}>
                Τιμή μονάδας: {Number(item.price).toFixed(2)} €
                {typeof item.stock === 'number' ? ` • Διαθέσιμα: ${item.stock}` : ''}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                type="button"
                onClick={() => onUpdateQty(item.productId, item.quantity - 1)}
                style={{ padding: '4px 10px', cursor: 'pointer' }}
              >
                -
              </button>
              <span style={{ minWidth: 24, textAlign: 'center' }}>
                {item.quantity}
              </span>
              <button
                type="button"
                disabled={typeof item.stock === 'number' && item.quantity >= item.stock}
                onClick={() => onUpdateQty(item.productId, item.quantity + 1)}
                style={{ padding: '4px 10px', cursor: 'pointer' }}
              >
                +
              </button>

              <strong style={{ minWidth: 80, textAlign: 'right' }}>
                {(Number(item.price) * Number(item.quantity)).toFixed(2)} €
              </strong>

              <button
                type="button"
                onClick={() => onRemoveItem(item.productId)}
                style={{ padding: '4px 8px', cursor: 'pointer' }}
              >
                Αφαίρεση
              </button>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 20,
          paddingTop: 14,
          borderTop: '1px solid #d4d4d8',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div style={{ fontSize: 18 }}>
          Σύνολο: <strong>{totalAmount.toFixed(2)} €</strong>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            onClick={onClearCart}
            style={{ padding: '8px 12px', cursor: 'pointer' }}
          >
            Άδειασμα καλαθιού
          </button>

          <Link
            to="/checkout"
            style={{
              padding: '8px 14px',
              borderRadius: 6,
              background: '#111827',
              color: '#fff',
              textDecoration: 'none',
            }}
          >
            Συνέχεια στο Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}