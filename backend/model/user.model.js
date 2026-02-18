import mongoose from "mongoose";
import "dotenv/config"
import JWT from "jsonwebtoken";
import bcrypt from "bcrypt"

const userSchema = new mongoose.Schema({
       fullname:{
          type:String,
          required:true
       },
       email:{
        type:String,
        required:true,
        unique:true
       },
       password:{
        type:String,
        required:true,
        },
        avatar:{
            type:String,
            required:true,
            default:""
        },
        refreshtoken:{
            type:String 
        }
},{timestamps:true})


userSchema.methods.genrateAccessToken = function(){
    return JWT.sign({email:this.email},process.env.JWT_SECRET);
}

userSchema.pre("save",async function(){
    this.password =await bcrypt.hash(this.password,10);
    this.refreshtoken=JWT.sign({email:this.email},process.env.JWT_SECRET)
})

export default mongoose.model("User",userSchema);