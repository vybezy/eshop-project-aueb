import { useState } from 'react';

export default function Register() { // runs every time react draws page
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function handleRegister(e) {
        e.preventDefault() // dont reset page
    }
    return (
        <div>
            <h1>Register</h1>
            <form>
                <input value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="First name" />
                <input value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Last name" />
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
                <input value={password} type="password" onChange={e => setPassword(e.target.value)} placeholder="Password" />
            </form>
            <button>
                type = "Register"
            </button>
        </div>
    );
}