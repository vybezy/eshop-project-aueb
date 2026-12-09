const jwt = require('jsonwebtoken');

function auth(req, res, next) {
    const header = req.headers.authorization; // read req header

    if (!header || !header.startsWith('Bearer ')) { // no token
        return res.status(401).json({ message: 'No token provided.' });
    }

    const token = header.split(' ')[1] // splits token into array and takes token part

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET); // throws if token is expired or fake, returns {id, role , etc}
        req.user = decoded; // only id and role in token (already json)
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Invalid or expired token.' });
    }
}

module.exports = auth;