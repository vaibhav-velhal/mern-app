const express = require("express");
const router = express.Router();

const rolesService = require("./roles.service.js");

// Create a role
router.post("/", rolesService.createRole);

// Get all roles
router.get("/", rolesService.getAllRoles);

// Edit role
router.patch("/:roleId", rolesService.editRole);

// Delete role
router.delete("/:roleId", rolesService.deleteRole);

module.exports = router;