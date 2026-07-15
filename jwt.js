const jwt = require('jsonwebtoken');
const User = require('./models/User');

const Authentication = async (req, res, next) => {
  try {
    const token = req.header("x-auth-token");
    if (!token) return res.status(401).json({ msg: "No token, access denied" });

    const secret = process.env.JWT_SECRET || 'dev_jwt_secret_change_me';
    const verified = jwt.verify(token, secret);

    req.userid = verified.userId;
    req.token = token;
    next();
  } catch (e) {
    console.error("Authentication error:", e.message);
    res.status(401).json({ msg: "Invalid token" });
  }
};

module.exports = Authentication;
