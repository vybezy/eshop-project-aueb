import { Link, useNavigate, useLocation } from 'react-router';

export default function Navbar({ cartCount }) {
  const navigate = useNavigate();
  useLocation(); // redraws navbar every time url changes

  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  function handleLogout(){
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  }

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

      {token ?( // if logged in show these
        <>
          <span>Γειά, {user.firstName}</span>
          <button onClick={handleLogout}>Αποσύνδεση</button>
        </>
      ) : ( // if logged out show these
        <>
          <Link to="/login" style={{ textDecoration: 'none' }}>
            Σύνδεση
          </Link>
          <Link to="/register" style={{ textDecoration: 'none' }}>
            Εγγραφή
          </Link>
        </>
      )}

      {user && user.role === 'Admin' && (
        <Link to="/adminproducts" style={{ textDecoration: 'none' }}>
          Admin
        </Link>
      )}
    </nav>
  );
}