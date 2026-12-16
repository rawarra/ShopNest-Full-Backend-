require("dotenv").config();

const express = require("express");

const dbConnection = require("./config/dbConnection.config");
const PORT = require("./config/server.config");

const productRoutes = require("./routes/products.route");
const authRoutes = require("./routes/userauth.route");
const orderRoutes = require("./routes/orders.route");

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const errorHandler = require("./utils/errorHandler");

const app = express();



// Middleware
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Backend API is running"
    });
});

// API Routes
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

// Not Found Route
app.use((req, res, next) => {
    const error = new Error("API route not found");
    error.statusCode = 404;
    next(error);
});

// Global Error Handler (Must be last)
app.use(errorHandler);

// Start Server
// const startServer = async () => {
//     try {
//         await connectDB();

//         app.listen(PORT, () => {
//             console.log(`Server running on port ${PORT}`);
//         });

//     } catch (err) {
//         console.log("Server startup failed:", err.message);
//         process.exit(1);
//     }
// };

// startServer();

dbConnection();
app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});