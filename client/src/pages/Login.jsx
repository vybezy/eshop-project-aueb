import { useState } from 'react';
import { useNavigate } from 'react-router';

import { login } from '../api';

export default function Login() { // runs every time react draws page

  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [message, Message] = useState('');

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
        setMessage('Logged in as: ' + data.user.firstName);

      } catch (err) {
        setMessage(err.message);
      }
  }

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
        <input value={password} type="password" onChange={e => setPassword(e.target.value)} placeholder="Password" />
        <button type="submit">
          Login
        </button>
      </form>
    </div>
  );
}