const SERVER_BASE = 'http://localhost:5000';

export default function ProductCard({ product, onAddToCart }) {
  const imageUrl = product.image
    ? `${SERVER_BASE}/${product.image.replace(/^\/+/, '')}`
    : '';

  const outOfStock = product.stock <= 0;

  const user = JSON.parse(localStorage.getItem('user')); // whos logged in (null if nobody)

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
      {imageUrl && (
        <img
          src={imageUrl}
          alt={product.name}
          style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 6 }}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      )}

      <h3 style={{ margin: '10px 0 4px' }}>{product.name}</h3>
      <p style={{ margin: '0 0 8px', fontSize: 14, color: '#555' }}>
        {product.category}
      </p>
      <p style={{ margin: '0 0 8px', fontSize: 14 }}>{product.description}</p>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong>{Number(product.price).toFixed(2)} €</strong>
        {user && user.role === 'Admin' && ( // only admin sees stock number
          <span>Stock: {product.stock}</span>
        )}
      </div>

      <button
        type="button"
        disabled={outOfStock}
        onClick={() => onAddToCart?.(product)}
        style={{ marginTop: 10, width: '100%', padding: 8, cursor: outOfStock ? 'not-allowed' : 'pointer' }}
      >
        {outOfStock ? 'Εξαντλήθηκε' : 'Προσθήκη στο καλάθι'}
      </button>
    </div>
  );
}