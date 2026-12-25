const joi = require("joi");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const authDb = require("./auth.db.js");

const authService = {};

// Register User
authService.registerUser = async (req, res, next) => {
    try {
        const reqBody = req.body;

        const schema = joi.object({
            firstName: joi.string().pattern(/^[A-Za-z ]+$/).min(2).max(20).required(),
            lastName: joi.string().pattern(/^[A-Za-z ]+$/).min(2).max(20).required(),
            email: joi.string().email().required(),
            password: joi.string().min(8).max(12).required(),
            role: joi.string().valid('Admin', 'Manager', 'User').default('User')
        })

        const {error, value} = schema.validate(reqBody, {
            // Joi rejects unknown properties by default
            abortEarly: false, // Returns all validation error at once instead of stopping at first
            stripUnknown: false // Tells the validator not to remove any keys or elements that are not explicitly defined in your schema
        });

        if (error) {
            console.log(error);
            const errorMessages = error.details.map(detail => detail.message);

            return res.status(400).json({
                msg: errorMessages
            });
        }

        value.password = await bcrypt.hash(value.password, 12);

        authDb.addUser(value)
            .then(function() {
                res.status(201).json({
                    statusCode: "201", 
                    msg: "User has inserted successfully!"
                }).end();
            })
            .catch(function(error) {
                if (error.code === 11000) {
                    res.status(409).json({
                        msg: "Email already exists"
                    }).end();
                    return;
                }
                next(error);
            })
    } catch (error) {
        next(error);
    }
}


// Login User
authService.login = async (req, res, next) => {
    try {
        const reqBody = req.body;
    
        const schema = joi.object({
            email: joi.string().email().required(),
            password: joi.string().min(8).max(12).required()
        })
    
        const {error, value} = schema.validate(reqBody, {
            // Joi rejects unknown properties by default
            abortEarly: false,
            stripUnknown: false
        });
        
        if(error) {
            console.log(error);
            res.status(400).json({msg: "Access forbidden"}).end();
            return;
        }
        
        const userData = await authDb.login(value);

        if (!userData || userData.isDeleted) {
            return res.status(401).json({
                msg: "Invalid email or password!"
            });
        }
        
        const isPasswordValid = await bcrypt.compare(
            value.password,
            userData.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                msg: "Invalid email or password!"
            });
        }

        const jwtSecret = process.env.JWT_SECRET_TOKEN;

        const token = jwt.sign(
            { userId: userData._id.toString(), role: userData.role }, 
            jwtSecret, 
            { expiresIn: "1d" }
        );
    
        res.status(200).json({token});

    } catch (error) {
        next(error);
    }
}

module.exports = authService;