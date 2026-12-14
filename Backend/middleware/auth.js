const jwt = require('jsonwebtoken');

module.exports = (...roles) => (req, res, next) => {
  try {
    const token = (req.headers.authorization || '').split(' ')[1];
    const user = jwt.verify(token, process.env.JWT_SECRET);
    if (!roles.includes(user.role)) {
      return res.status(403).json({ message: 'Akses ditolak.' });
    }
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ message: 'Silakan login ulang.' });
  }
};
