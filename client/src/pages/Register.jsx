import { useState } from 'react';
import { useNavigate } from 'react-router';

import { register } from '../api';

export default function Register() { // runs every time react draws page
    const navigate = useNavigate();

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

      const [message, setMessage] = useState('');


    async function handleRegister(e) {
        e.preventDefault() // dont reset page

        try {
            await register({ firstName, lastName, email, password}); // becomes user in api.js then into JSON to server
            navigate('/login')

        } catch (err) {
            setMessage(err.message);
        }

    }

    return (
        <div>
            <h1>Register</h1>
            <form onSubmit={handleRegister}>
                <input value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="First name" />
                <input value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Last name" />
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
                <input value={password} type="password" onChange={e => setPassword(e.target.value)} placeholder="Password" />
                <button type="submit">
                    Register
                </button>
            </form>
            <p>{message}</p>
        </div>
    );
}