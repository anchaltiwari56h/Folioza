
const express = require("express");

const { updateProfile, getPortfolio } = require("../controllers/userControllers");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.put("/profile", protect , updateProfile);
router.get("/:username/portfolio", getPortfolio);


module.exports = router;