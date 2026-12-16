const authService = require("../services/userauth.service");
const jwt = require("jsonwebtoken");

// Register User
const registerApi = async (req, res, next) => {
    try {
        const { username, email, password, role } = req.body;

        if (!username || !email || !password || !role) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!["user", "admin"].includes(role)) {
            return res.status(400).json({
                message: "Invalid role"
            });
        }

        const user = await authService.registerUser(
            username,
            email,
            password,
            role
        );

        const token = jwt.sign(
            {
                userId: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES || "1d" }
        );

        res.status(201).json({
            message: "User registered successfully",
            role: user.role,
            token
        });

    } catch (err) {
        next(err);
    }
};

// Login User
const loginApi = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Both email and password are required"
            });
        }

        const user = await authService.loginUser(email, password);

        const token = jwt.sign(
            {
                userId: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES || "1d"
            }
        );

        res.status(200).json({
            message: "Login Successful",
            token
        });

    } catch (err) {
        next(err);
    }
};

module.exports = {
    registerApi,
    loginApi
};