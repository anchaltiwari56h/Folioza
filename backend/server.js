require("dotenv").config();
const express = require('express');
const cors = require("cors");

const connectDB = require('./src/config/db');
const authRoutes = require("./src/routes/authRoutes");
const portfolioRoutes = require("./src/routes/portfolioRoutes");
const resumeRoutes = require("./src/routes/resumeRoutes");
const userRoutes = require("./src/routes/userRoutes");
const aiRoutes = require("./src/routes/aiRoutes");
const contactRoutes = require("./src/routes/contactRoutes");



const app = express();

const PORT = process.env.PORT || 5000;
w
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/portfolios", portfolioRoutes);
app.use("/api/resumes", resumeRoutes);

app.use("/api/users", userRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/contact", contactRoutes);

app.get("/", (req, res) =>{
    res.json({
        success: true,
        message: "Welcome To The Portfolio."
    });
});

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();