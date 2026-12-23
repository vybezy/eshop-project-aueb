import { useState } from 'react';
import { useNavigate } from 'react-router';

import { register } from '../api';

const greekUppercaseRegex = /^[ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ\s-]+$/; // capital greek, no accents
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function checkName(val, emptyMsg) {
    if (!val.trim()) return emptyMsg;
    if (!greekUppercaseRegex.test(val)) return 'Επιτρέπονται μόνο κεφαλαία ελληνικά χωρίς τόνους.';
    return '';
}

function checkEmail(val) {
    if (!val.trim()) return 'Το email είναι υποχρεωτικό.';
    if (!emailRegex.test(val)) return 'Μη έγκυρη μορφή email.';
    return '';
}

export default function Register() { // runs every time react draws page
    const navigate = useNavigate();

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [message, setMessage] = useState('');
    const [submitted, setSubmitted] = useState(false); // true after the first click on the button

    const today = new Date().toISOString().split('T')[0]; // registration date

    // live validation
    const rules = {
        length: password.length >= 8,
        number: /\d/.test(password),
        letter: /[a-zA-Zα-ωΑ-Ω]/.test(password),
        symbol: /[!@#$%^&*]/.test(password),
    };
    const passwordOk = rules.length && rules.number && rules.letter && rules.symbol;

    const errors = {
        firstName: checkName(firstName, 'Το όνομα είναι υποχρεωτικό.'),
        lastName: checkName(lastName, 'Το επώνυμο είναι υποχρεωτικό.'),
        email: checkEmail(email),
        password: !password ? 'Ο κωδικός είναι υποχρεωτικός.' : (passwordOk ? '' : 'Ο κωδικός δεν είναι έγκυρος.'),
        confirmPassword: !confirmPassword ? 'Η επιβεβαίωση κωδικού είναι υποχρεωτική.'
            : (confirmPassword !== password ? 'Οι κωδικοί δεν ταιριάζουν.' : ''),
    };
    const formOk = Object.values(errors).every(err => err === '');

    function show(value) {
        return submitted || value !== '';
    }

    // green border if valid red if not
    function inputClass(value, error) {
        if (!show(value)) return 'field input';
        return error ? 'field input is-invalid' : 'field input is-valid';
    }

    // small message under box
    function fieldMsg(value, error) {
        if (!show(value)) return null;
        return error
            ? <span className="validation-msg is-error">{error}</span>
            : <span className="validation-msg is-success">✔ Έγκυρο</span>;
    }

    // one line of password checklist
    function rule(ok, text) {
        return (
            <div className={ok ? 'rule valid-rule' : 'rule invalid-rule'}>
                <span className="status-icon">{ok ? '✔' : '✘'}</span> {text}
            </div>
        );
    }

    async function handleRegister(e) {
        e.preventDefault(); // dont reset page
        setSubmitted(true);

        if (!formOk) return; // red messages say what is wrong

        try {
            await register({ firstName, lastName, email, password }); // becomes user in api.js then into JSON to server
            navigate('/login');
        } catch (err) {
            setMessage(err.message);
        }
    }

    return (
        <main className="container main-content">
            <section className="card">
                <div className="card-header card-header-responsive">
                    <div>
                        <h2 className="card-title">
                            <span className="dot"></span>
                            Φόρμα Εγγραφής Πελάτη
                        </h2>
                        <p className="card-desc">Συμπληρώστε τα στοιχεία σας</p>
                    </div>
                </div>

                <form onSubmit={handleRegister} className="stack" noValidate>
                    <div className="form-grid customer-grid">

                        <div>
                            <label htmlFor="custFirstName" className="field-label">Όνομα *</label>
                            <input type="text" id="custFirstName"
                                value={firstName} onChange={e => setFirstName(e.target.value)}
                                placeholder="π.χ. ΔΗΜΗΤΡΗΣ"
                                className={inputClass(firstName, errors.firstName)} />
                            <p className="hint">Κεφαλαία ελληνικά χωρίς τόνους</p>
                            {fieldMsg(firstName, errors.firstName)}
                        </div>

                        <div>
                            <label htmlFor="custLastName" className="field-label">Επώνυμο *</label>
                            <input type="text" id="custLastName"
                                value={lastName} onChange={e => setLastName(e.target.value)}
                                placeholder="π.χ. ΠΑΠΑΔΟΠΟΥΛΟΣ"
                                className={inputClass(lastName, errors.lastName)} />
                            <p className="hint">Κεφαλαία ελληνικά χωρίς τόνους</p>
                            {fieldMsg(lastName, errors.lastName)}
                        </div>

                        <div>
                            <label htmlFor="custEmail" className="field-label">Email *</label>
                            <input type="email" id="custEmail"
                                value={email} onChange={e => setEmail(e.target.value)}
                                placeholder="user@email.com"
                                className={inputClass(email, errors.email)} />
                            {fieldMsg(email, errors.email)}
                        </div>

                        <div>
                            <label htmlFor="custRegDate" className="field-label">Ημερομηνία Εγγραφής *</label>
                            <input type="date" id="custRegDate" value={today} readOnly
                                className="field field-readonly" />
                        </div>

                        <div className="span-wide">
                            <label htmlFor="custPassword" className="field-label">Password *</label>
                            <input type="password" id="custPassword"
                                value={password} onChange={e => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className={inputClass(password, errors.password)} />
                            {fieldMsg(password, errors.password)}

                            <div className="rules">
                                {rule(rules.length, 'Τουλάχιστον 8 χαρακτήρες')}
                                {rule(rules.number, 'Τουλάχιστον 1 αριθμό (0-9)')}
                                {rule(rules.letter, 'Τουλάχιστον 1 γράμμα')}
                                {rule(rules.symbol, 'Τουλάχιστον 1 σύμβολο (!@#$%^&*)')}
                            </div>
                        </div>

                        <div>
                            <label htmlFor="custConfirmPassword" className="field-label">Επιβεβαίωση Password *</label>
                            <input type="password" id="custConfirmPassword"
                                value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                                placeholder="••••••••"
                                className={inputClass(confirmPassword, errors.confirmPassword)} />
                            {fieldMsg(confirmPassword, errors.confirmPassword)}
                        </div>

                    </div>

                    <div className="form-actions form-actions-top">
                        {message && <span className="validation-msg is-error">{message}</span>}
                        <button type="submit" className="btn-primary btn-register">
                            Εγγραφή
                        </button>
                    </div>
                </form>
            </section>
        </main>
    );
}
