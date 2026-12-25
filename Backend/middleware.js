const jwt = require("jsonwebtoken");
const middleware = {};

// Request Middleware
middleware.auth = function(req, res, next) {
    var token = req.headers.authorization ? req.headers.authorization : null;

    if(token) {
        const jwtSecret = process.env.JWT_SECRET_TOKEN;

        token = token.replace("Bearer ", "");

        jwt.verify(token, jwtSecret, function(error, decoded) {
            if(error) {
                console.log(error);
                res.status(401).json({msg: "Access forbidden!"}).end();
                return;
            } else {
                req.user = decoded;
                next();
            }
        })
    } else {
        res.status(403).json({msg: "Invalid token!"}).end();
        return;
    }
}

middleware.authorizeRoles = function(...allowedRoles) {

    return function(req, res, next) {
        
        if(!req.user) {
            return res.status(401).json({ msg: "Authentication required!"});
        }

        if(!allowedRoles.includes(req.user.role)){
            return res.status(403).json({ msg: "You don't have permission to access this resource!"});
        }

        next();
    }
}

// Response Middleware
middleware.resp = function(error, req, res, next) {
    console.log(error);
    res.status(500).json({ msg: "Something went wrong, please try again later!"});
}

module.exports = middleware;