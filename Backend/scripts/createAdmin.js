require("dotenv").config();

const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const dbUrl = require("./../config/mongodb.connect.js")

const User = require("./../model/user.model.js");

async function createAdmin() {

    try {

        // await mongoose.connect(dbUrl);
        await dbUrl;

        const existingAdmin = await User.findOne({
            email: process.env.ADMIN_EMAIL.toLowerCase()
        });

        if (existingAdmin) {
            console.log("Admin account already exists!");
            return;
        }

        const hashedPassword = await bcrypt.hash(
            process.env.ADMIN_PASSWORD,
            12
        );

        const admin = new User({
            firstName: process.env.ADMIN_FIRST_NAME,
            lastName: process.env.ADMIN_LAST_NAME,
            email: process.env.ADMIN_EMAIL,
            password: hashedPassword,
            role: "Admin"
        });

        await admin.save();

        console.log("Admin account created successfully!");

    } catch (error) {

        console.log(error);

    } finally {

        await mongoose.disconnect();

    }
}

createAdmin();