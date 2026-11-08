const rateLimit = require('express-rate-limit');

/**
 * Login rate limiter: strictly enforces a maximum of 5 login attempts
 * per 15-minute window per client IP, returning HTTP 429 when exceeded.
 */
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  standardHeaders: true, // Send RateLimit-* headers
  legacyHeaders: false, // Disable deprecated X-RateLimit-* headers
  statusCode: 429,
  message: {
    success: false,
    message:
      'Too many login attempts from this IP. Please try again after 15 minutes.',
  },
});

module.exports = { loginLimiter };
