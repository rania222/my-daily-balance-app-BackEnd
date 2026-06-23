const express = require("express");
const router = express.Router();
const quotes = require("../quotesData");
const requireAuth = require('../middleware/authMiddleware');


router.get("/quote-of-the-hour", requireAuth, (req, res) => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  res.json(quotes[randomIndex]);
});


module.exports = router;