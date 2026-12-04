const Portfolio = require("../models/Portfolio");
const transporter = require("../config/email");

const sendContactMessage = async (req, res) => {
    try {
        const { portfolioId } = req.params;
        const { name, email, subject, message } = req.body;

        // Validate required fields
        if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
            return res.status(400).json({
                message: "Please fill in all fields.",
            });
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({
                message: "Please enter a valid email address.",
            });
        }

        // Find the published portfolio and its owner
        const portfolio = await Portfolio.findOne({
            _id: portfolioId,
            isPublic: true,
        }).populate("user");

        if (!portfolio || !portfolio.user) {
            return res.status(404).json({
                message: "Portfolio not found.",
            });
        }

        const owner = portfolio.user;

        // Choose the owner's preferred contact email
        const recipient = owner.profile?.contactEmail || owner.email;

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: recipient,
            replyTo: email.trim(),
            subject: `Portfolio enquiry: ${subject.trim()}`,
            text: `
Hello ${owner.name},

You have received a new message through your Folioza portfolio.

From: ${name.trim()}
Email: ${email.trim()}
Subject: ${subject.trim()}

Message:
${message.trim()}
            `,
        });

        return res.status(200).json({
            message: "Your message has been sent successfully!",
        });

    } catch (error) {
        console.error("Contact form error:", error);

        return res.status(500).json({
            message: "Unable to send your message right now. Please try again later.",
        });
    }
};

module.exports = { sendContactMessage };