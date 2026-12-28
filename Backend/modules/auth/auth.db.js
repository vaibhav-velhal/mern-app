const userModel = require("../../models/user.model.js");
const authDb = {};

// register
authDb.addUser = function(userObj) {
    var newUser = new userModel(userObj);
    return newUser.save();
}

// login
authDb.login = function(value) {
    return userModel.findOne({ email: value.email.toLowerCase()}).populate("role");
}

module.exports = authDb;