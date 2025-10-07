
import express from 'express'
import { imgGenetor } from '../middleware/Genrator.js'
import { con } from '../middleware/Data.js'
 const routeres=express.Router()

 routeres.post("/genrate",con,imgGenetor)

 export const genrated=routeres