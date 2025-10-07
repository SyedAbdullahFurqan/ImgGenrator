

import express from 'express'

import { Scam } from '../models/Contact.js';
const route=express.Router()
/*
route.get('/', async (req, res) => {
try {
 
  
    res.send("notes page2 ");
 

} catch (error) {
  console.log(error,"erorors")
}

});
*/


route.post( '/', async (req, res) => {




// bcrypte is used for password hiding from user or secuurty purpose
//const salt=10

//const hashed=await bcrypt.hash(password,salt)

const getting=req.body



try {

await Scam.create(getting)
 res.status(200).json({msg:"contact is register"})

} catch (error) {
 res.status(500).json({msg:"contact is not register"})
console.log(error,"interanl server error")
}

})


 export  const contact=route