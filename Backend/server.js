import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT;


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