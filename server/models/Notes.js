


import mongoose from "mongoose"


const notes= new mongoose.Schema({

    title:{
        type:String,
        required:true
    },
   desscription:{
        type:String,
        required:true
    },
   tag:{
        type:String,
        required:true
    },




})

module.exports=mongoose.model("Notes",notes)