const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Generate JWT Token
const generateToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        {
            expiresIn: "30d",
        }
    );
};

// =====================
// REGISTER USER
// =====================
const registerUser = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            role,
            phone,
            address,
            department,
        } = req.body;

        // Check if user exists
        const userExists = await User.findOne({
            email,
        });

        if (userExists) {
            return res.status(400).json({
                message: "User already exists",
            });
        }

        // Make your email admin automatically
        const userRole =
            email === "harsh2004rana@gmail.com"
                ? "admin"
                : role || "customer";

        const user = await User.create({
            name,
            email,
            password,
            role: userRole,
            phone: phone || "",
            address: address || "",
            department: department || "General",
        });

        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                phone: user.phone,
                address: user.address,
                department: user.department,
                token: generateToken(user._id),
            });
        } else {
            res.status(400).json({
                message: "Invalid user data",
            });
        }
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: error.message,
        });
    }
};

// =====================
// LOGIN USER
// =====================
const loginUser = async (req, res) => {
    try {
        const {
            email,
            password,
        } = req.body;

        const user = await User.findOne({
            email,
        });

        if (
            user &&
            (await user.matchPassword(
                password
            ))
        ) {
            // Update Last Login
            user.lastLogin = new Date();
            await user.save();

            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                phone: user.phone,
                address: user.address,
                department: user.department,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({
                message:
                    "Invalid Email or Password",
            });
        }
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    registerUser,
    loginUser,
};