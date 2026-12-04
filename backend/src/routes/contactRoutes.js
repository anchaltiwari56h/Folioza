const express = require("express");
const { sendContactMessage } = require("../controllers/contactController");

const router = express.Router();

router.post("/:portfolioId", sendContactMessage);

module.exports = router;