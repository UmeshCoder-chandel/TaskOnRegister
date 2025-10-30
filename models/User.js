import { request } from "express";
import mongoose  from "mongoose";
import { type } from "os";

const UserSchema= new mongoose.Schema({
    firstName:{
        type:String,required:true
    },
    lastName:{
        type:String,required:true
 },
 Email:{
    type:String, required:true,unique:true
 },
 password:{
    type:String, required:true
 }
})

const User=mongoose.model("User",UserSchema)
export default User;