const express = require("express");

const {
    uploadResume: uploadResumeController
} = require("../controllers/resumeController");

const protect = require("../middleware/authMiddleware");
const resumeUpload = require("../middleware/resumeUpload");

const router = express.Router();

router.post(
    "/:portfolioId",
    protect,
    resumeUpload.single("resume"),
    uploadResumeController
);

module.exports = router;