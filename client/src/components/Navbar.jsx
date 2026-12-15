import { Link } from 'react-router';

export default function Navbar({ cartCount }) {
  return (
    <nav
      style={{
        display: 'flex',
        gap: 16,
        alignItems: 'center',
        padding: '12px 16px',
        borderBottom: '1px solid #e5e7eb',
        background: '#f9fafb',
        flexWrap: 'wrap',
      }}
    >
      <Link to="/" style={{ fontWeight: 600, textDecoration: 'none' }}>
        Κατάλογος
      </Link>
      <Link to="/cart" style={{ textDecoration: 'none' }}>
        Καλάθι ({cartCount})
      </Link>
      <Link to="/orders" style={{ textDecoration: 'none' }}>
        Οι Παραγγελίες μου
      </Link>
      <Link to="/login" style={{ textDecoration: 'none' }}>
        Σύνδεση
      </Link>
      <Link to="/register" style={{ textDecoration: 'none' }}>
        Εγγραφή
      </Link>
      <Link to="/adminproducts" style={{ textDecoration: 'none' }}>
        Admin
      </Link>
    </nav>
  );
}