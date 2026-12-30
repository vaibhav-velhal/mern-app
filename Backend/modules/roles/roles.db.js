const rolesModel = require("../../models/role.model.js");
const userModel = require("./../../models/user.model.js");
const { ObjectId } = require("mongoose").Types;

const rolesDb = {};

// Create role
rolesDb.createRole = function(roleObj) {
    var newRole = new rolesModel(roleObj);
    return newRole.save();
}

// Get all roles
rolesDb.getAllRoles = function() {
    return rolesModel.find({"isDeleted": { $ne: true }});
}

// Edit role
rolesDb.editRole = function(roleId, newRole) {
    return rolesModel.updateOne(
        {
            _id: new ObjectId(roleId), 
            "isDeleted": { $ne: true }
        },
        { $set: newRole }
    )
}

// Get Assigned Role's Users Count
rolesDb.getAssignedUsersCount = function(roleId) {
    return userModel.countDocuments({
        "isDeleted": { $ne: true },
        role: roleId
    });
};

// Delete role
rolesDb.deleteRole = async (roleId) => {

    return rolesModel.updateOne(
        {
            _id: new ObjectId(roleId),
            "isDeleted": { $ne: true }
        },
        { 
            $set: { "isDeleted": true }
        }
    )
}

module.exports = rolesDb;