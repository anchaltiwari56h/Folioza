
const express = require("express");

const {createPortfolio,
       getPortfolio,
       getPortfolios,
       updatePortfolio,
      deletePortfolio , 
      getPortfolioUsername, 
      getMyPortfolio,
      checkPortfolioLinks
} = require("../controllers/portfolioControllers");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getPortfolios);
router.get("/public/:username/:portfolioId", getPortfolioUsername);

router.get("/my", protect, getMyPortfolio);

router.post("/:id/link-check", protect, checkPortfolioLinks);

router.get("/:id", protect , getPortfolio);

router.post("/", protect, createPortfolio);
router.put("/:id", protect, updatePortfolio);
router.delete("/:id", protect , deletePortfolio);


module.exports = router;