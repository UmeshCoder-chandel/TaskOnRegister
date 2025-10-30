import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config();
const mon= async()=>{
    try {
        await mongoose.connect(process.env.MOGO_RL)
        console.log("mongoose connected")
    } catch (error) {
        console.log("mongoose not connected")

        
    }
}
export default mon;