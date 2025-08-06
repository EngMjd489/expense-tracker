
import mongoose from "mongoose";

const url = process.env.url as string;

export default async function connectDB() {
    return await mongoose.connect(url).then(() => {
        console.log("Connected to MongoDB");
    }).catch(error => {
        console.log("Failed to connect to mongodb");
    });
}