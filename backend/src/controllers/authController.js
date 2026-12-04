const crypto = require("crypto");
const transporter = require("../config/email");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// SIGNUP
const signup = async (req, res) => {
    try {
        let { name, email, password, username } = req.body;

        // Required fields
        if (!name || !email || !password || !username) {
            return res.status(400).json({
                message: "Name, email, username and password are required"
            });
        }

        // Validate input types
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            typeof username !== "string"
        ) {
            return res.status(400).json({
                message: "Invalid input format"
            });
        }

        name = name.trim();
        email = email.trim().toLowerCase();
        username = username.trim().toLowerCase();

        // Validate name
        if (!name || name.length > 60) {
            return res.status(400).json({
                message: "Name must be between 1 and 60 characters"
            });
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                message: "Please enter a valid email"
            });
        }

        // Validate password
        if (password.length < 8 || password.length > 72) {
            return res.status(400).json({
                message: "Password must be between 8 and 72 characters"
            });
        }

        // Validate username
        const usernameRegex = /^[a-z0-9-]{3,30}$/;

        if (!usernameRegex.test(username)) {
            return res.status(400).json({
                message: "Username must contain only lowercase letters, numbers and hyphens (3-30 characters)"
            });
        }

        // Check existing email
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists with this email"
            });
        }

        // Check existing username
        const existingUsername = await User.findOne({ username });

        if (existingUsername) {
            return res.status(409).json({
                message: "Username already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            username
        });

        // Generate JWT
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.status(201).json({
            message: "Account created successfully",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                username: user.username
            }
        });

    } catch (error) {
        console.error("Signup error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email or username already exists"
            });
        }

        res.status(500).json({
            message: "Server error during signup"
        });
    }
};


// LOGIN
const login = async (req, res) => {
    try {
        let { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        if (
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                message: "Invalid input format"
            });
        }

        email = email.trim().toLowerCase();

       const user = await User.findOne({ email }).select("+password");
       
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                username: user.username
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        res.status(500).json({
            message: "Server error during login"
        });
    }
};


// GET CURRENT USER
const getMe = async (req, res) => {
    try {
        res.status(200).json({
            user: {
                id: req.user._id,
                name: req.user.name,
                email: req.user.email,
                username: req.user.username,
                profile: req.user.profile
            }
        });

    } catch (error) {
        console.error("Get user error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

const requestPasswordReset = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email || typeof email !== "string") {
            return res.status(400).json({
                message: "Please provide a valid email"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const user = await User.findOne({ email: normalizedEmail });

        // Always return the same response to avoid revealing registered emails.
        const successMessage = {
            message: "If an account exists with this email, a reset link will be sent."
        };

        if (!user) {
            return res.status(200).json(successMessage);
        }

        // Generate a secure random token.
        const resetToken = crypto.randomBytes(32).toString("hex");

       const hashedToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

await User.updateOne(
    { _id: user._id },
    {
        $set: {
            resetPasswordToken: hashedToken,
            resetPasswordExpires: new Date(Date.now() + 15 * 60 * 1000)
        }
    }
);

        const resetURL =
            `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: "Reset Your Folioza Password",
            html: `
                <h2>Password Reset Request</h2>
                <p>We received a request to reset your Folioza password.</p>
                <p>This link expires in 15 minutes.</p>
                <a href="${resetURL}">Reset My Password</a>
                <p>If you didn't request this, you can ignore this email.</p>
            `
        });

        return res.status(200).json(successMessage);

    } catch (error) {
        console.error("Password reset request error:", error);

        return res.status(500).json({
            message: "Unable to process your request right now."
        });
    }
};


const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        if (!password || typeof password !== "string") {
            return res.status(400).json({
                message: "Please provide a new password"
            });
        }

        if (password.length < 8 || password.length > 72) {
            return res.status(400).json({
                message: "Password must be between 8 and 72 characters"
            });
        }

        // Hash the received token to compare with the stored hash.
        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        // Find the user with a valid, unexpired reset token.
        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpires: { $gt: Date.now() }
        }).select("+resetPasswordToken +resetPasswordExpires");

        if (!user) {
            return res.status(400).json({
                message: "Reset link is invalid or has expired"
            });
        }

        // Hash and save the new password.
        user.password = await bcrypt.hash(password, 10);

        // Invalidate the reset token after successful use.
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;

        await user.save();

        return res.status(200).json({
            message: "Password reset successfully. Please log in."
        });

    } catch (error) {
        console.error("Reset password error:", error);

        return res.status(500).json({
            message: "Unable to reset password right now"
        });
    }
};

module.exports = {
    signup,
    login,
    getMe,
    requestPasswordReset,
     resetPassword,
};
