const joi = require("joi");
const bcrypt = require("bcrypt");
const allUsersDb = require("./allUsers.db.js");
const allUsersService = {};

// Admin & Manager: Get all users
allUsersService.getAllUsers = async (req, res, next) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 5;
        const currentUserRole = req.user.role;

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
        
        const skip = (page - 1) * limit;

        const usersData = await allUsersDb.getAllUsers(skip, limit, currentUserRole);

        const totalUsers = await allUsersDb.countAllUsers(currentUserRole);

        const totalPages = Math.ceil(totalUsers/limit);

        if(!usersData){
            return res.status(500).json({
                success: false,
                message: "No users found"
            });
        }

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
        
        if(output.modifiedCount === 1) {
            res.status(200).json({output, msg: "User has deleted successfully!"})
        } else {
            res.status(404).json({msg: "No user found to delete!"})
        }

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
            delete reqBody.role
        }
        
        const updateSchema = joi.object({
            firstName: joi.string().pattern(/^[A-Za-z ]+$/).min(2).max(20).required(),
            lastName: joi.string().pattern(/^[A-Za-z ]+$/).min(2).max(20).required(),
            email: joi.string().email().required(),
            password: joi.string().min(8).max(12),
            role: joi.string().valid('Admin', 'Manager', 'User').default('User')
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
        
        if(output.modifiedCount === 1) {
            res.status(200).json({output, msg: "User has updated successfully!"})
        } else if (output.modifiedCount === 0) {
            res.status(404).json({msg: "Please update at least one field"})
        }  else {
            res.status(404).json({msg: "No user found to update!"})
        }

    } catch(error) {
        next(error);
    }
}


module.exports = allUsersService;