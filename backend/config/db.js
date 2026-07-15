const mongoose = require("mongoose");

const connectDB = async () => {
    const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/taskmanager";

    try {
        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log("MongoDB connected successfully.");
    } catch (error) {
        console.log("MongoDB not available, using in-memory task storage.");
        console.log(error.message);
    }
};

module.exports = connectDB;