const express = require("express");
const app = express();
const router = express.Router();
const cors = require("cors");
require("dotenv").config();

const mongodbConn = require("./config/mongodb.connect.js");
const middleware = require("./middleware.js");

const authRoutes = require("./modules/auth/auth.routes.js");
const userRoutes = require("./modules/user/user.routes.js");
const allUsersRoutes = require("./modules/allUsers/allUsers.routes.js");
const roles = require("./modules/roles/roles.routes.js");

app.use(express.json());
app.use(cors());

// Routes
// auth
router.use("/api/auth", authRoutes);

// user
router.use("/api/user", middleware.auth, userRoutes);

// allUsers
router.use("/api/allUsers", middleware.auth, allUsersRoutes);

// roles
router.use("/api/roles", middleware.auth, middleware.authorizeRoles("Admin"), roles)

app.use(router);

// Response Middleware
router.use(middleware.resp);



// Connect db and Run server
mongodbConn
    .then(function() {
        console.log("[>>>] Connected to database.");
        app.listen(3000, () => {
            console.log("[>>>] The service is running on port 3000");
        });
    }).catch(function(error) {
        console.log(error);
    });