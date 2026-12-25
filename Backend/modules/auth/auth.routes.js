const express = require("express");
const router = express.Router();
const middleware = require("./../../middleware.js");

const authService = require("./auth.service.js");

// Admin-only Registration
router.post("/registration", middleware.auth, middleware.authorizeRoles("Admin"), authService.registerUser);

// Public Login
router.post("/login", authService.login);


module.exports = router;