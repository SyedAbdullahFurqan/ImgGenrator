
import {User}from "../models/User.js"
import axios from "axios"
const YOUR_API_KEY="0b0ba219924d826734e1a4338f22275d03a5183ed0e63bd50bb975381626693f5534ba623492e9c1a21cf593d09fa277"
export  const imgGenetor=async(req,res)=>{


try {
   // return res.json({msg:datas, rec:"data is recived"})

   // return res.json({msg:prompt, rec:users})
// return  res.json({msg:datas,tokens:taken,userDATAS:users})
    const {prompt}=   req.body
console.log(prompt)
  const taken=    req.tokens
 const ID= req.user._id

 const users=  await User.findById(ID)
 console.log(users)

if (!users || !prompt) {
   return res.status(400).json({success:false,msg:"missing details"})
}
if (users.creadit == 0 || User.creadit < 0) {
      return res.status(400).json({success:false,msg:"creadit is no more"})
}
const form = new FormData()
form.append("prompt",prompt)


 const gets= await axios.post('https://clipdrop-api.co/text-to-image/v1',form, {

  headers: {
    'x-api-key': YOUR_API_KEY,
  },
responseType:"arraybuffer"
})
  

  console.log(gets)

const base64Imges=   Buffer.from(gets.data,"binary").toString("base64")
const resultImges=`data:image/png;base64,${base64Imges}`
await User.findByIdAndUpdate(users._id, { creadit: users.creadit - 1 });

return res.json({success:true, msg:"imgGenerated",resultImges ,credits:users.creadit - 1 })


} catch (error) {
    return res.json({errors:error})
}


}