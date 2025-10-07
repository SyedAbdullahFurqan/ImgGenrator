import jwt from "jsonwebtoken"
import { User } from "../models/User.js"




const data= async (req,res, next)=>{
 const token= req.header("Authorization")


if (!token) {
   return res.status(401).json({msg:"unauthotziation"})
}

const trim=token.replace("Bearer"," ").trim()



 try {
  
const verify=jwt.verify(trim,"this my courese")



//const verifyEmail= await User.findOne({emails:verify.email})
const userData = await User.findOne({ email: verify.email })

   


req.user=userData
req.tokens=token
    next()
    }

 catch (error) {

return  res.status(500).json({msg:error+"error"})

 }   
}


export const con=data