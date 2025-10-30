import jwt from "jsonwebtoken"

const auth =(req,res,next)=>{
    try {
        const token=req.headers.authorization
        if(!token) return res.status(400).json("no token")

            const decored= jwt.verify(token,process.env.JWT_SECREST)
            req.user=decored
            next()
    } catch (error) {
        res.status(500).json(error)
    }
}
export default auth