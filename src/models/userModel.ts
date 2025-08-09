import mongoose, { Schema } from "mongoose";



const userSchema = new mongoose.Schema({
    userName : {
        type:String,
        unique:true,
    },
    password:{
         type:String,
    }
})

export const User = mongoose.model("User",userSchema);
