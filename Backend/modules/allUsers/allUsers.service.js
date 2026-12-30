const joi = require("joi");
const bcrypt = require("bcrypt");
const allUsersDb = require("./allUsers.db.js");
const roleModel = require("./../../models/role.model.js");

const allUsersService = {};

// Admin & Manager: Get all users
allUsersService.getAllUsers = async (req, res, next) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 5;
        
        const currentUserRole = req.user.role;
        
        if (
            typeof req.query.search !== "undefined" &&
            typeof req.query.search !== "string"
        ) {
            return res.status(400).json({
                msg: "Invalid search parameter!"
            });
        }

        const search = (req.query.search || "").trim();
        
        if (
            !Number.isInteger(page) ||
            !Number.isInteger(limit) ||
            page < 1 ||
            limit < 1 ||
            limit > 100
        ) {
            return res.status(400).json({
                msg: "Invalid pagination parameters!"
            });
        }

        let searchCondition = {};

        if(search) {
            const matchingRoles = await roleModel.find({
                role: {
                    $regex: search,
                    $options: "i",
                },
                "isDeleted": false
            }).select("_id");

            const roleIds = matchingRoles.map(role => role._id);
            
            searchCondition = {
                $or: [
                    { firstName: { $regex: search, $options: "i" } },
                    { lastName: { $regex: search, $options: "i" } },
                    { email: { $regex: search, $options: "i" } },
                    { role: { $in: roleIds } }
                ]
            };
        }
        
        const skip = (page - 1) * limit;

        const usersData = await allUsersDb.getAllUsers(skip, limit, searchCondition, currentUserRole);

        const totalUsers = await allUsersDb.countAllUsers(currentUserRole, searchCondition);

        const totalPages = Math.ceil(totalUsers/limit);

        res.status(200).json({
            success: true,
            usersData,
            totalUsers,
            currentPage: page,
            totalPages,
            limit
        });

    } catch(error) {
        next(error);
    }
}

// Admin & Manager: Get a single user from all users
allUsersService.getUserById = async (req, res, next) => {
    try {
        const { userId } = req.params;
        const currentUserRole = req.user.role;

        const userData = await allUsersDb.getUserById(userId, currentUserRole);
        
        if(!userData) {
            res.status(404).json({msg: "No user found!"})
        }
        
        res.status(200).json(userData);
        
    } catch (error) {
        next(error);
    }
}


// Admin & Manager: Delete a single user by ID
allUsersService.deleteUserById = async (req, res, next) => {
    try {
        const {userId} = req.params;
        const currentUserRole = req.user.role;

        const output = await allUsersDb.deleteUserById(userId, currentUserRole);
        
        if (output.matchedCount === 0) {
            return res.status(404).json({
                msg: "No active user found to delete!"
            });
        }

        return res.status(200).json({
            output,
            msg: "User deleted successfully!"
        });

    } catch(error) {
        next(error);
    }
}


// Admin & Manager: Edit a single user by ID
allUsersService.editUserById = async (req, res, next) => {
    try{
        const reqBody = req.body;
        const {userId} = req.params;
        
        const currentUserRole = req.user.role;
        
        if(reqBody.password === '') {
            delete reqBody.password
        }
        
        if(currentUserRole !== "Admin") {
            const userRoleId = await roleModel.findOne({
                role: "User"
            }).select("_id");

            reqBody.role = userRoleId._id.toString();
        }
        
        const updateSchema = joi.object({
            firstName: joi.string().pattern(/^[A-Za-z ]+$/).min(2).max(20).required(),
            lastName: joi.string().pattern(/^[A-Za-z ]+$/).min(2).max(20).required(),
            email: joi.string().email().required(),
            password: joi.string().min(8).max(12),
            role: joi.string().pattern(/^[0-9a-fA-F]{24}$/).required()
        }).min(1);
        
        const { value, error } = updateSchema.validate(reqBody, {
            // Joi rejects unknown properties by default
            abortEarly: false, // Returns all validation error at once instead of stopping at first
            stripUnknown: false // Tells the validator not to remove any keys or elements that are not explicitly defined in your schema
        });
        
        if (error) {
            console.log(error);
            const errorMessages = error.details.map(detail => detail.message);
            
            return res.status(400).json({
                msg: errorMessages
            });
        }
        
        if (value.password) {
            value.password = await bcrypt.hash(value.password, 12);
        }

        const output = await allUsersDb.editUserById(userId, value, currentUserRole);
        
        if (output.matchedCount === 0) {
            return res.status(404).json({
                msg: "No active user found!"
            });
        }

        if (output.modifiedCount === 0) {
            return res.status(200).json({
                msg: "No changes were made."
            });
        }

        return res.status(200).json({
            output,
            msg: "User updated successfully!"
        });

    } catch(error) {
        next(error);
    }
}


module.exports = allUsersService;