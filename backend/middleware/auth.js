


// const express = require("express");

// const bcrypt = require("bcryptjs");

// const jwt = require("jsonwebtoken");

// const User = require("../models/user");

// const router = express.Router();


// // REGISTER

// router.post("/register", async (req, res) => {

//     try {

//         const {
//             name,
//             email,
//             password,
//             role,
//         } = req.body;

//         // check existing user

//         const existingUser = await User.findOne({ email });

//         if (existingUser) {

//             return res.status(400).json({
//                 message: "User already exists",
//             });
//         }

//         // hash password

//         const hashedPassword = await bcrypt.hash(password, 10);

//         // create user

//         const user = await User.create({

//             name,
//             email,

//             password: hashedPassword,

//             role,
//         });

//         res.status(201).json({
//             message: "User registered successfully",
//         });

//     } catch (error) {

//         console.log(error);

//         res.status(500).json({
//             message: error.message,
//         });
//     }
// });


// // LOGIN

// router.post("/login", async (req, res) => {

//     try {

//         const {
//             email,
//             password,
//         } = req.body;

//         // find user

//         const user = await User.findOne({ email });

//         if (!user) {

//             return res.status(400).json({
//                 message: "Invalid email",
//             });
//         }

//         // compare password

//         const isMatch = await bcrypt.compare(
//             password,
//             user.password
//         );

//         if (!isMatch) {

//             return res.status(400).json({
//                 message: "Invalid password",
//             });
//         }

//         // create token

//         const token = jwt.sign({

//             id: user._id,

//             role: user.role,

//         },

//         process.env.JWT_SECRET,

//         {
//             expiresIn: "1d",
//         });

//         res.json({

//             token,

//             role: user.role,

//             message: "Login successful",
//         });

//     } catch (error) {

//         console.log(error);

//         res.status(500).json({
//             message: error.message,
//         });
//     }
// });

// module.exports = router;



const jwt = require("jsonwebtoken");

const auth = (roles = []) => {

    return (req, res, next) => {

        const token = req.headers.authorization;

        if (!token) {

            return res.status(401).json({
                message: "No token provided",
            });
        }

        try {

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            req.user = decoded;

            // role check

            if (
                roles.length &&
                !roles.includes(decoded.role)
            ) {

                return res.status(403).json({
                    message: "Access denied",
                });
            }

            next();

        } catch (error) {

            res.status(401).json({
                message: "Invalid token",
            });
        }
    };
};

module.exports = auth;