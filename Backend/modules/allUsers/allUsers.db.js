const userModel = require("../../models/user.model.js");
const roleModel = require("./../../models/role.model.js")
const { ObjectId } = require("mongoose").Types;

const allUsersDb = {};

// Helper function : Get Role ID by Role Name
const getRoleId = async (roleName) => {
    const roleData = await roleModel.findOne({
        role: roleName
    }).select("_id");

    if (!roleData) {
        throw new Error(`${roleName} role not found!`);
    }

    return roleData._id;
};
// ***************************** //

// ***** View All Users ***** //
// Admin and Manager: View all users
allUsersDb.getAllUsers = async (skip, limit, search, currentUserRole) => {
    let filter = {
        isDeleted: { $ne: true }
    };
    
    if (currentUserRole === "Manager") {
        const adminRoleId = await getRoleId("Admin");

        filter.role = { $ne: adminRoleId._id };
    }

    filter = {
        $and: [
            filter,
            search
        ]
    };

    return userModel.find(filter, { password: 0 })
        .sort({ _id: 1 })
        .skip(skip)
        .limit(limit)
        .populate("role"); 
}

// Admin and Manager: Count all non-deleted users
allUsersDb.countAllUsers = async (currentUserRole, search) => {

    let filter = {
        isDeleted: { $ne: true }
    };

    if (currentUserRole === "Manager") {
        const adminRole = await roleModel.findOne({ role: "Admin" }).select("_id");

        filter.role = { $ne: adminRole._id };
    }

    filter = {
        $and: [
            filter,
            search
        ]
    };

    return userModel.countDocuments(filter);
}

// ***** View Single User ***** //
// Admin and Manager: Get a single user from all users By Id
allUsersDb.getUserById = async (userId, currentUserRole) => {

    let filter = {
        _id: new ObjectId(userId),
        isDeleted: { $ne: true }
    };

    if (currentUserRole === "Manager") {
        const adminRoleId = await getRoleId("Admin");

        filter.role = { $ne: adminRoleId };
    }

    return userModel.findOne(filter, { password: 0 })
        .populate("role");
};


// ***** Delete User ***** //
// Admin and Manager: Delete a single user by ID
allUsersDb.deleteUserById = async (userId, currentUserRole) => {

    let filter = {
        _id: new ObjectId(userId),
        isDeleted: { $ne: true }
    };

    if (currentUserRole === "Admin") {
        const adminRoleId = await getRoleId("Admin");

        filter.role = { $ne: adminRoleId };

    } else if (currentUserRole === "Manager") {
        const userRoleId = await getRoleId("User");

        filter.role = userRoleId;
    }

    return userModel.updateOne(
        filter,
        {
            $set: {
                isDeleted: true
            }
        }
    );
};


// ***** Edit User ***** //
// Admin & Manager: Edit a single user by ID
allUsersDb.editUserById = async (userId, userData, currentUserRole) => {

    let filter = {
        _id: new ObjectId(userId),
        isDeleted: { $ne: true }
    };

    if (currentUserRole === "Admin") {
        const adminRoleId = await getRoleId("Admin");

        filter.role = { $ne: adminRoleId };

    } else if (currentUserRole === "Manager") {
        const userRoleId = await getRoleId("User");

        filter.role = userRoleId;
    }

    return userModel.updateOne(
        filter,
        {
            $set: userData
        }
    );
};


module.exports = allUsersDb;