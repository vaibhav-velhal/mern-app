const userModel = require("./../../model/user.model.js");
const { ObjectId } = require("mongoose").Types;

const allUsersDb = {};

// ***** View All Users ***** //
// Admin and Manager: View all users
allUsersDb.getAllUsers = function(skip, limit, currentUserRole) {
    if(currentUserRole === "Admin") {
        return userModel.find(
            {"isDeleted": { $ne: true }}, {password: 0}
        ).sort({ _id: 1 }).skip(skip).limit(limit);

    } else if (currentUserRole === "Manager") {
        return userModel.find(
            { isDeleted: { $ne: true }, role: { $ne: "Admin" }}, {password: 0}
        ).sort({ _id: 1 }).skip(skip).limit(limit);
    } 
}

// Admin and Manager: Count all non-deleted users
allUsersDb.countAllUsers = function(currentUserRole) {

    if(currentUserRole === "Admin") {

        return userModel.countDocuments({ isDeleted: { $ne: true } });

    } else if (currentUserRole === "Manager") {
        return userModel.countDocuments({
            isDeleted: { $ne: true },
            role: { $ne: "Admin" }
        });
    } 
}

// ***** View Single User ***** //
// Admin and Manager: Get a single user from all users By Id
allUsersDb.getUserById = function(userId, currentUserRole) {

    if(currentUserRole === "Admin") {
        return userModel.findOne(
            { _id: new ObjectId(userId), "isDeleted": { $ne: true }}, 
            {password: 0}
        );
    } else if (currentUserRole === "Manager") {
        return userModel.findOne(
            {
                _id: new ObjectId(userId), 
                "isDeleted": { $ne: true },
                role: { $ne: "Admin" }
            }, 
            { password: 0 }
        );
    }    
}


// ***** Delete User ***** //
// Admin and Manager: Delete a single user by ID
allUsersDb.deleteUserById = function(userId, currentUserRole) {
    
    if(currentUserRole === "Admin") {
        return userModel.updateOne(
            { 
                _id: new ObjectId(userId),
                "isDeleted": { $ne: true },
                // role: { $ne: "Admin" }
            }, 
            { $set: { isDeleted: true }}
        )
    } else if (currentUserRole === "Manager") {
        return userModel.updateOne(
            { 
                _id: new ObjectId(userId), 
                "isDeleted": { $ne: true },
                role: "User"
            }, 
            { 
                $set: { isDeleted: true }
            }
        )
    }
}


// ***** Edit User ***** //
// Admin & Manager: Edit a single user by ID
allUsersDb.editUserById = function(userId, userData, currentUserRole) {

    if(currentUserRole === "Admin") {
        return userModel.updateOne(
            { 
                _id: new ObjectId(userId), 
                "isDeleted": { $ne: true }, 
                // role: { $ne: "Admin" }
            },
            { $set: userData }
        );
    } else if (currentUserRole === "Manager") {
        return userModel.updateOne(
            { 
                _id: new ObjectId(userId),
                "isDeleted": { $ne: true },
                role: "User"
            },
            { $set: userData }
        );
    }
}


module.exports = allUsersDb;