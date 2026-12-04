
const express = require("express");

const {
    signup,
    login,
    getMe,
    requestPasswordReset,
    resetPassword
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");
const rateLimit = require("express-rate-limit");

const router = express.Router();

// Login limiter
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    message: {
        message: "Too many login attempts. Please try again after 15 minutes."
    },
    standardHeaders: true,
    legacyHeaders: false
});

// Signup limiter
const signupLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    message: {
        message: "Too many signup attempts. Please try again later."
    },
    standardHeaders: true,
    legacyHeaders: false
});

// Password reset request limiter
const resetRequestLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    message: {
        message: "Too many password reset requests. Please try again later."
    },
    standardHeaders: true,
    legacyHeaders: false
});

// Authentication routes
router.post("/signup", signupLimiter, signup);
router.post("/login", loginLimiter, login);
router.get("/me", protect, getMe);

// Password reset routes
router.post("/forgot-password", resetRequestLimiter, requestPasswordReset);
router.post("/reset-password/:token", resetPassword);

module.exports = router;
