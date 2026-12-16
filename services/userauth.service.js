const User = require("../models/user.model");

const {
    hashPassword,
    comparePassword
} = require("../security/userauth.security");

// Register User
const registerUser = async (username, email, password, role) => {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
        const error = new Error("Email already exists");
        error.statusCode = 409;
        throw error;
    }

    const hashedPassword = await hashPassword(password);

    const user = await User.create({
        username,
        email,
        password: hashedPassword,
        role: role
    });

    return user;
};

// Login User
const loginUser = async (email, password) => {

    const user = await User.findOne({ email });

    if (!user) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    return user;
};

module.exports = {
    registerUser,
    loginUser
};