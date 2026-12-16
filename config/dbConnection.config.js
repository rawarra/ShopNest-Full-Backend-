const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("Atlas MongoDB Connected Successfully");
    } catch (err) {
        console.log("Atlas MongoDB Connection Failed:", err.message);
        throw err;
    }
};

module.exports = connectDB;
