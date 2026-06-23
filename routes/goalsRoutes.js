const express = require("express");
const router = express.Router();
const requireAuth = require("../middleware/authMiddleware");
const goalCtrl = require("../controllers/goalsController");

router.get("/", requireAuth, goalCtrl.get_goals);
router.post("/", requireAuth, goalCtrl.post_goal);
router.put("/:id", requireAuth, goalCtrl.put_goal);
router.patch("/:id", requireAuth, goalCtrl.patch_goal);
router.delete("/:id", requireAuth, goalCtrl.delete_goal);

module.exports = router;
