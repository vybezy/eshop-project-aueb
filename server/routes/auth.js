const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const express = require('express'); // imports express library in var express
const router = express.Router(); // uses router from the library

const User = require('../models/User'); // imports user file

router.post('/register', async (req, res) => {

    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
        return res.status(400).json({ message: 'All fields are required.' });
    }

    const hasLength = password.length >= 8;
    const hasNumber = /\d/.test(password);
    const hasLetter = /[a-zA-Zα-ωΑ-Ω]/.test(password);
    const hasSymbol = /[!@#$%^&*]/.test(password);

    if ( !hasLength){
        return res.status(400).json({ message: 'Password too short.'})
    }
    if (!hasNumber){
        return res.status(400).json({ message: 'Password must have at least one number.'})
    }
    if (!hasLetter){
        return res.status(400).json({ message: 'Password must have at least one letter'})
    }
    if (!hasSymbol){
        return res.status(400).json({ message: 'Password must have at least one special character.'})
    }

    const existingUser = await User.findOne({ email: email}); // finds user with the given email (if they exist)
    if (existingUser) { // if the user exists means email is taken
        return res.status(400).json({ message: 'Email taken.' });
    }

    const user = new User({ firstName, lastName, email, password }); // creates new user with the given values
    await user.save(); // saves in db

    return res.status(201).json({
        message: 'Successfully registered.',
        user: { id: user._id, firstName: user.firstName, email: user.email, role: user.role }
    })
});

module.exports = router;