const mongoose = require("mongoose");

const url = process.env.MONGO_DB_URL;
const username = process.env.MONGO_DB_US;
const pass = process.env.MONGO_DB_PASS;
const db = process.env.MONGO_DB_DB;

const dbUrl = `mongodb+srv://${username}:${pass}@${url}/${db}`;

module.exports = mongoose.connect(dbUrl);