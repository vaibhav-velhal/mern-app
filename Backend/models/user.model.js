const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    firstName: { type: String, minlength: 2, maxlength: 20, required: true },
    lastName: { type: String, minlength: 2, maxlength: 20, required: true },
    email: { type: String, unique: true, lowercase: true, minlength: 3, maxlength: 30, required: true },
    password: {
        type: String,
        required: true
    },
    isDeleted: { type: Boolean, default: false },
    role: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Role",
        required: true
    }
});

module.exports = mongoose.model('users', userSchema);