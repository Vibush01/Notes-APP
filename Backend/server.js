import express from 'express';
import { env } from './config/env.js'
import { connectDB } from './config/db.js';
import { configureCloudinary } from './config/cloudinary.js';


const app = express();
const PORT = env.PORT;
connectDB();
configureCloudinary();

app.get('/',(req,res)=>{
    res.send("Server running");
});


app.listen(PORT,(err)=>{
    if(err){
        console.error("Error", err.message);
    }else{
        console.log(`Server running on PORT no ${PORT}`)
    }
})