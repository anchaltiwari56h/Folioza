
const express = require("express");
const protect = require("../middleware/authMiddleware");

const { generateBio, generateProjectDescription } = require("../controllers/aiController");

const router = express.Router();

// AI Bio Generator
router.post("/generate-bio", protect, generateBio);

// AI Project Description Generator
router.post("/generate-project-description", protect, generateProjectDescription);

module.exports = router;
