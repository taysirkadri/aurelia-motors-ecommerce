const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Extracts and verifies a Bearer JWT token from the Authorization header.
 *
 * OAuth 2.0 / RFC 6750 Note:
 * This middleware follows the standard Bearer Token format:
 *   Authorization: Bearer <token>
 * To extend this API for external OAuth 2.0 / OIDC providers (e.g., Google, Auth0),
 * validate the issuer (iss), audience (aud), and JWKS signature here before mapping
 * the provider subject (`sub`) to a local User record.
 */
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Provide a valid Bearer token.',
      });
    }

    const token = authHeader.slice(7).trim();

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Authentication token is missing.',
      });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res.status(500).json({
        success: false,
        message: 'Server authentication configuration error.',
      });
    }

    const decoded = jwt.verify(token, secret);
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Token is valid, but the associated user no longer exists.',
      });
    }

    req.user = user;
    return next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Authentication token has expired.',
      });
    }

    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid authentication token.',
      });
    }

    return next(error);
  }
};

module.exports = { protect };
