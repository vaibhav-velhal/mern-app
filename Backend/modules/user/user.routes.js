const express = require("express");
const router = express.Router();
const userService = require("./user.service.js");

// Get own profile details
router.get("/", userService.getOwnProfileDetails);

// Edit own profile details
router.patch("/", userService.editOwnProfileDetails);

// Delete own profile
router.delete("/", userService.deleteProfile);

module.exports = router;