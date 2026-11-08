const express = require('express');
const { register, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { loginLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

// POST /api/auth/register — Create a new user account
router.post('/register', register);

// POST /api/auth/login — Authenticate & return JWT (rate-limited: 5 req / 15 min)
router.post('/login', loginLimiter, login);

// GET /api/auth/me — Verify Bearer JWT and return current user profile
router.get('/me', protect, getMe);

module.exports = router;
