import mongoose from "mongoose";
import { env } from './env.js'


export const connectDB = async () => {
    try{
        await mongoose.connect(env.MONGO_URI);
        console.log('MongoDB Connected!');
    }catch(error){
        console.error("Error connecting MongoDB",error.message);
        process.exit(1);
    }
}