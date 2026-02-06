import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRouter from "./route.js";
import cors from "cors";
dotenv.config();
const port = process.env.PORT || 5000;
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            dbName: "Spotify"
        });
        console.log("DB Connected 🟢");
    }
    catch (error) {
        console.log("Failed DB 🔴");
        process.exit(1);
    }
};
const app = express();
app.use(express.json());
app.use(cors());
app.use("/api/v1", userRouter);
app.get("/", (req, res) => {
    res.send("Good Morning Pawan");
});
app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`);
    connectDB();
});
