const express = require("express");
const router = express.Router();
const requireAuth = require("../middleware/authMiddleware");
const {
  get_mood,
  post_mood,
  put_mood,
  delete_mood,
} = require("../controllers/moodController");

router.get("/mood", requireAuth, get_mood);

router.post("/mood", requireAuth, post_mood);

router.put("/mood/:id", requireAuth, put_mood);

router.delete("/mood/:id", requireAuth, delete_mood);

module.exports = router;
