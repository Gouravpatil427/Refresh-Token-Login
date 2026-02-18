import express from "express";
import cors from "cors";
import "dotenv/config"
import connectDB from "./config/DB.js";

import userRouter from "./router/user.route.js"

const app=express();
const PORT = process.env.PORT || 5500;
app.use(cors())
app.use(express.json())

connectDB()

app.get("/",(req,res)=>{
     return res.json({message:"App Is Live...."})
})

app.use("/api/users",userRouter)
app.listen(PORT,()=>{
    console.log("server is  rouning...")
})

