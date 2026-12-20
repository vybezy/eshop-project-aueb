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
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <div className="brand-icon">
              <Link to="/" className="brand-link" title="Επιστροφή στην αρχή">
                  <img src="/logo.png" alt="Platon Gym & Fitness" className="brand-logo"/>
              </Link>
          </div>
          <div>
              <h1 className="brand-title">
                  PLATON <span className="title-gym">GYM</span> <span className="title-fitness">& FITNESS</span>
              </h1>
              <p className="brand-subtitle">Επαγγελματικός Γυμναστηριακός Εξοπλισμός</p>
          </div>
        </div>

        <nav className="nav-links">

          {user && user.role === 'Admin' && (
            <Link to="/adminproducts">
              Admin
            </Link>
          )}

          <Link to="/">
            Κατάλογος
          </Link>
          <Link to="/orders">
            Οι Παραγγελίες μου
          </Link>
          <Link to="/cart">
            Καλάθι ({cartCount})
          </Link>

          {token ?( // if logged in show these
            <>
              <button onClick={handleLogout}>Αποσύνδεση</button>
            </>
          ) : ( // if logged out show these
            <>
              <Link to="/login">
                Σύνδεση
              </Link>
              <Link to="/register">
                Εγγραφή
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}