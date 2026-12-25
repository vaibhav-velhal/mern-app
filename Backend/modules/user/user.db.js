const userModel = require("./../../model/user.model.js");
const { ObjectId } = require("mongoose").Types;

const userDb = {};

// Get own profile details
userDb.getOwnProfileDetails = function(userId) {
    return userModel.findOne({ _id: new ObjectId(userId)}, {password: 0});
}

// Edit own profile details
userDb.editOwnProfileDetails = function(userId, userData) {
    return userModel.updateOne(
        { 
            _id: new ObjectId(userId), 
            "isDeleted": { $ne: true }
        },
        { $set: userData }
    );
}

// Delete own profile
userDb.deleteProfile = function(userId) {
    return userModel.updateOne(
        {
            _id: new ObjectId(userId),
            "isDeleted": { $ne: true }
        },
        { $set: { "isDeleted": true }}
    )
}

module.exports = userDb;