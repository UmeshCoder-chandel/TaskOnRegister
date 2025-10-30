import User from "../models/User.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import crypto from "crypto"
import sendEmail from "../util/sendmail.js";
dotenv.config()

const Register= async(req,res)=>{
    try {
        const {firstName,lastName,Email,password}=req.body; 

        const emailCheck=await User.findOne({Email})
        if(emailCheck) return res.status(400).json("email is already there")


           const passHashed =await bcrypt.hash(password ,10);

           await User.create({firstName,lastName,Email ,password:passHashed})
           res.json("User Register")
        } catch (error) {
        res.json("User not  Register" ,error)
        
    }
}
const Login =async(req,res)=>{
    try {
        const {Email,password}=req.body;
        const user= await User.findOne({Email})
        if(!user) return res.status(400).json("Invailed Email or password")

            const match= await bcrypt.compare(password ,user.password)
            if(!match) return res.status(400).json("invailed password")
                const token =jwt.sign({id:user._id},process.env.JWT_SECREST,{expiresIn:"7d"})

                res.json({token})
    } catch (error) {
        res.status(500).json(error)
    }
}

const Profile=async(req,res)=>{
    try {
        const user=await User.findById(req.user.id).select("-password")
        res.json(user);
    } catch (error) {
        res.status(500).json(error)
    }
}


const ForgetPassword= async(req,res)=>{
    try {
        
        const user = await User.findOne({Email:req.body.Email})
        if(!user) return res.status(400).json("email sent if user exist")


   const token = crypto.randomBytes(32).toString("hex");
   user.resetToken=token;
   user.resetTokenExpr =Date.now()+5*60*1000

   await user.save();

   const link = `${process.env.Clinct_URL}/reset/${token}`
   await sendEmail({
    to:user.Email,
    subject:"Passwerd Reset",
    html:`click the link for reset password <a href="${link}">${link}</a>`
   })

res.json("reset link send it")

    } catch (error) {
        res.status(500).json(error)
        console.log(error)
        
    }
}
 
const ResetPassword=async(req,res)=>{
    const user =await User.findOne({
        resetToken:req.params.token,
        resetTokenExpr:{$gt:Date.now()}
    })
    if(!user) return res.status(400).json("invailed token or expired")

        user.password = await bcrypt.hash(req.body.password,10)
        user.resetToken = undefined;
        user.resetTokenExpr =undefined;
        await user.save();
        res.json("password was reset success")
}





export {Register,Login,Profile,ForgetPassword,ResetPassword}