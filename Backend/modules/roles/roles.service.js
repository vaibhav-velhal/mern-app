const joi = require("joi");
const rolesDb = require("./roles.db.js");

const rolesService = {};

// Create Role
rolesService.createRole = async (req, res, next) => {
    try {
        const reqBody = req.body;

        const schema = joi.object({
            role: joi.string().min(2).max(20).required()
        })

        const {error, value} = schema.validate(reqBody, {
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


        rolesDb.createRole(value)
            .then(function(output) {
                
                res.status(201).json({
                    status: true, 
                    msg: "Role has inserted successfully!"
                }).end();
            })
            .catch(function(error) {
                if (error.code === 11000) {
                    res.status(409).json({
                        msg: "Role already exists"
                    }).end();
                    return;
                }
                next(error);
            })
    } catch (error) {
        next(error);
    }
}


// Get all roles
rolesService.getAllRoles = async (req, res, next) => {
    try {
        const rolesData = await rolesDb.getAllRoles();

        if(!rolesData){
            return res.status(500).json({
                success: false,
                message: "No roles found"
            });
        }

        res.status(200).json({
            success: true,
            rolesData
        });

    } catch(error) {
        next(error);
    }
}

// Edit role
rolesService.editRole = async (req, res, next) => {
    try {
        const { roleId } = req.params;

        const schema = joi.object({
            role: joi.string().trim().min(2).max(20).required()
        });

        const { error, value } = schema.validate(req.body, {
            abortEarly: false
        });

        if (error) {
            const errorMessages = error.details.map(
                detail => detail.message
            );

            return res.status(400).json({
                msg: errorMessages
            });
        }

        const output = await rolesDb.editRole(roleId, value);

        if (output.matchedCount === 0) {
            return res.status(404).json({
                msg: "No active role found!"
            });
        }

        if (output.modifiedCount === 0) {
            return res.status(200).json({
                msg: "No changes were made."
            });
        }

        return res.status(200).json({
            output,
            msg: "Role updated successfully!"
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                msg: "Role already exists"
            });
        }

        next(error);
    }
};

// Delete role
rolesService.deleteRole = async (req, res, next) => {
    try {
        const { roleId } = req.params;
        
        const assignedUsers = await rolesDb.getAssignedUsersCount(roleId);
    
        if (assignedUsers > 0) {
            return res.status(409).json({
                success: false,
                msg: `Cannot delete this role. It is currently assigned to ${assignedUsers} user(s). Please reassign those users first.`
            });
        }

        const output = await rolesDb.deleteRole(roleId);

        if (output.matchedCount === 0) {
            return res.status(404).json({
                msg: "No active role found to delete!"
            });
        }

        return res.status(200).json({
            output,
            msg: "Role deleted successfully!"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = rolesService;