import JWT from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()

export const authenticate = (req, res, next) => {
    const authHeader = req.header("Authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(400).json({success:false, message:"Missing Token"})
    }

    const token = authHeader.split(' ')[1]

    if (!token) {
        return res.status(400).json({success:false, message:"Missing Token"})
    }
        
    try {
        const decoded = JWT.verify(token, process.env.JWT_SECRET_KEY)

        if (!decoded || !decoded.username || typeof decoded.username !== "string") {
            return res.status(401).json({success:false, message:"Invalid Token."})
        }
      
        req.user = decoded
        next()
    }
    catch (error) {
        return res.status(401).json({success:false, message:"Authentication Server Error."})
    }
}