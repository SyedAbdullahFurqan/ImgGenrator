import express from 'express'
import bcrypt, { hashSync } from "bcrypt";
import {User} from "../models/User.js"
import { validation } from '../middleware/midlle.js';

import { midlle } from '../validation/validation.js';

import { errorMiddle } from '../errormidlle/error.js';
import { login } from '../validation/login.js';
import { compares } from '../middleware/check.js';
import {con} from "../middleware/Data.js"
//import datas from "../api.json" assert { type: "json" };
 const route=express.Router()






route.get('/', async (req, res) => {
  
    res.send("notes page ");
 
});









 // this is register logic in this register we take data  from body req 
route.route('/about').post( validation(midlle), async (req, res,next) => {
  console.log(req.body)
try {
  
  const {name,email,password}=req.body
// bcrypte is used for password hiding from user or secuurty purpose
//const salt=10

//const hashed=await bcrypt.hash(password,salt)

const exist= await User.findOne({email})
if (exist) {
    return res.status(400).json({msg:"alerdy have email"})
} 
 const usera= await User.create({
  name,
  email,
  password,
  creadit:3

})
res.status(200).json(
  {
  msg:"register",
    token:await usera.generateToken()
  ,userid:usera._id.toString()
})
 
} catch (error) {

  next(error)

}
});




route.route('/login').post( compares(login),async (req, res,next) => {

// validation of login 
//compares(login),
  const {email,password}=req.body


// bcrypte is used for password hiding from user or secuurty purpose
//const salt=10

//const hashed=await bcrypt.hash(password,salt)


const exist= await User.findOne({email})

console.log(exist)
 const users=  await bcrypt.compare(password,exist.password)
try {





 if (!exist) {
    return res.status(400).json({msg:"invalid email"})
} 


if (users) {
  res.status(200).json(
  {
  msg:"login succesful",
  admin:{names:exist.name,credits:exist.creadit},
//admin:{name:exist.name,emails:exist.email},
    token:await exist.generateToken(),
  userid:exist._id.toString()
})
}else {
        return res.status(400).json({msg:"invalid password"})
  }

 

} catch (error) {
  res.status(500).json(error,"internal server error")
console.log(error)
}
 
});



/*
route.get("/apis", async (req, res, next) => {
  return res.status(200).json({ data: datas });
});
*/


route.route('/user').get(con,async (req, res,next) => {

try{
const resp= req.user
 res.status(200).json({msg:resp})

} catch (error) {
  res.status(500).json(error,"internal server error")
console.log(error)
}
 
});








export const page= route; 
