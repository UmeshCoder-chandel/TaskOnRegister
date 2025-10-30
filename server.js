import express from "express"
import mon from "./db/db.js";
import dotenv from "dotenv"
import userRouter from "./router/userRouter.js"
dotenv.config();
const app= express();

mon();

app.use(express.json());

app.use("/api/auth", userRouter )

app.listen(process.env.PORT,()=>{
    console.log("Server stared");
    
})