import mongoose from "mongoose";
import "dotenv/config"

export default async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGOS_URL);
        console.log("Mongose DB Connected....")
    }catch(error){
        console.log(error);
        process.exit(1)
    }
} 