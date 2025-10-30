import nodemailer from "nodemailer"
import dotenv from "dotenv"
dotenv.config();
const sendEmail= async (to,subject,html)=>{
    try{
        if(!to) throw new Error("email missing")
    const transporter=nodemailer.createTransport({
        service:"gmail",
        auth:{
            user: process.env.EMAIL_USER,
            pass :process.env.EMAIL_PASS
        }
    })
    await transporter.sendMail({
        from:process.env.EMAIL_USER,
        to,
        subject,
        html
    })
    console.log("sent to it",to);
}catch(error){
    console.log("email error" ,error);
    
}
    
}

export default sendEmail;