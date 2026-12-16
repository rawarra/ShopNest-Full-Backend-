
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

const authMiddleware = (...allowedRoles) => {
    return async (req, res, next) => {
        try {
            // 1. Get token from request headers
            const authHeaders = req.headers.authorization;

            if (!authHeaders || !authHeaders.startsWith("Bearer ")) {
                return res.status(401).json({
                    message: "Access Denied. Token Missing"
                });
            }

            // 2. Extract token
            const token = authHeaders.split(" ")[1];

            // 3. Verify JWT token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // 4. Find logged-in user in database
            const user = await userModel.findById(decoded.userId).select("-password");

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            // 5. Attach user details to request
            req.user = user;

            // 6. Role-Based Access Control
            if (
                allowedRoles.length > 0 &&
                !allowedRoles.includes(user.role)
            ) {
                return res.status(403).json({
                    message: "Forbidden. You don't have permission to access this"
                });
            }

            // 7. Allow request to continue
            next();

        } catch (err) {
            if (err.name === "JsonWebTokenError" ||
                err.name === "TokenExpiredError") {
                return res.status(401).json({
                    message: "Invalid or expired token"
                });
            }

            next(err);
        }
    };
};

module.exports = authMiddleware;
