const express = require("express");
const router = express.Router();
const middleware = require("./../../middleware.js");

const allUsersService = require("./allUsers.service.js");


// Admin and Manager: View all users
router.get("/", middleware.authorizeRoles("Admin", "Manager"), allUsersService.getAllUsers)

// Admin and Manager: View single user from all users
router.get("/:userId", middleware.authorizeRoles("Admin", "Manager"), allUsersService.getUserById);

// Admin and Manager: Delete a single user by ID
router.delete("/:userId", middleware.authorizeRoles("Admin", "Manager"), allUsersService.deleteUserById);

// Admin and Manager: Edit single user from all users
router.patch("/:userId", middleware.authorizeRoles("Admin", "Manager"), allUsersService.editUserById);


module.exports = router;