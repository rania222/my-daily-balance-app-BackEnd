const express = require("express");
const router = express.Router();
const {
  signup,
  login,
  profile,
  upload_img,
} = require("../controllers/authController");
const requireAuth = require("../middleware/authMiddleware");
const User = require("../models/User");
const multer = require("multer");
const upload = multer({ storage: multer.diskStorage({}) });
const jwt = require("jsonwebtoken");
require("dotenv").config();

// Signup route
router.post("/signup", signup);

// Login route
router.post("/login", login);

//to get the information about user after login
router.get("/profile", requireAuth, profile);

router.post("/logout", requireAuth, (req, res) => {
  res.clearCookie("jwt", { httpOnly: true, path: "/" });
  res.json({ message: "Logged out successfully" });
});
//profile img

router.post("/upload", upload.single("avatar"), upload_img);

module.exports = router;
