const jwt = require('jsonwebtoken');

const generateToken = (userId) => {
  const secret = process.env.JWT_SECRET;
  
  if (!secret) {
    throw new Error('JWT_SECRET is not configured. Please set it in your .env file.');
  }
  
  return jwt.sign(
    { userId },
    secret,
    { expiresIn: '7d' } // Token expires in 7 days
  );
};

module.exports = generateToken;


