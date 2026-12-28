const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema({
    role: {
        type: String, 
        trim: true,
        unique: true,
        required: true
    },
    isDeleted: { type: Boolean, default: false },
});


module.exports = mongoose.model('Role', roleSchema);