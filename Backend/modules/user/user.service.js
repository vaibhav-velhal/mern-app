const userDb = require("./user.db.js");
const joi = require("joi");
const bcrypt = require("bcrypt");
const userService = {};

// Get own profile details
userService.getOwnProfileDetails = function(req, res, next) {
    try {
        const userId = req.user.userId;
    
        userDb.getOwnProfileDetails(userId)
            .then(function(userData) {
                if(!userData) {
                    return res.status(404).json({msg: "User not found!"});
                }
                res.status(200).json(userData)
            }).catch(function(error) {
                next(error);
            })
    } catch (error) {
        next(error);
    }
}

// Edit own profile details
userService.editOwnProfileDetails = async (req, res, next) => {
    try {
        const reqBody = req.body;
        const userId = req.user.userId;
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

        const output = await userDb.editOwnProfileDetails(userId, value);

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


// Delete own profile
userService.deleteProfile = async (req, res, next) => {
    try {
        const userId = req.user.userId;

        const output = await userDb.deleteProfile(userId);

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


module.exports = userService;