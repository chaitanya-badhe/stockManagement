const express = require("express");
const { register, login, getMe, updateProfile } = require("../controllers/auth.controller")
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();


//post /api/auth/register 

router.post("/register", register);
router.post("/login", login);
router.get("/Me", protect, getMe);
router.patch("/profile", protect, updateProfile);

module.exports = router;