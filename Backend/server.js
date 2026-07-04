import express from 'express';
import { env } from './config/env.js'
import { connectDB } from './config/db.js';

const app = express();
await connectDB();

app.use(express.json());

app.get('/',(req,res)=>{
    res.send("Server running");
});


app.listen(env.PORT,(err)=>{
    if(err){
        console.error("Error", err.message);
    }else{
        console.log(`Server running on PORT no ${env.PORT}`)
    }
})