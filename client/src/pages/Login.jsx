import { useState } from 'react';
import { useNavigate } from 'react-router';

import { login } from '../api';

export default function Login() { // runs every time react draws page

  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [message, setMessage] = useState('');

  async function handleLogin(e) {
      e.preventDefault() // dont reset page

      try {
        const data = await login({ email, password }); // login route returns {token, user}

        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        if (data.user.role === 'Admin') {
          navigate('/adminproducts');
        } else {
          navigate('/');
        }

      } catch (err) {
        setMessage(err.message);
      }
  }

  return (
    <main className="container main-content">
      <section className="card">
        {/* register card */}
        <div className="card-header">
          <div>
            <h2 className="card-title">
              <span className="dot"></span>
              Φόρμα Σύνδεσης Πελάτη
            </h2>
            <p className="card-desc">Συμπληρώστε τα στοιχεία σας</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="stack">
          <div className="form-grid customer-grid">
            <div>
              <label htmlFor="loginEmail" className="field-label">Email *</label>
              <input id="loginEmail" type="email" required
                value={email} onChange={e => setEmail(e.target.value)}
                placeholder="Email"
                className="field input" />
            </div>

            <div>
              <label htmlFor="loginPassword" className="field-label">Password *</label>
              <input id="loginPassword" type="password" required
                value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Password"
                className="field input" />
            </div>
          </div>

          <div className="form-actions form-actions-top">
            <span className="validation-msg">{message}</span>
            <button type="submit" className="btn-primary btn-register">
              Σύνδεση
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}