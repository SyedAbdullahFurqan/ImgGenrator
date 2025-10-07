import React, { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from './content/Auth.jsx';
import { useSelector } from 'react-redux';
const Navbar = () => {


   const {isLogin,Nama,Res,Credits,Loginss}= useAuth()
    const [Change, setChange] = useState("");
 const credits= useSelector(state => state.counter.credits)
console.log(Change)
console.log( "my name" ,Nama)
console.log(credits +"this is redux credit")
console.log(Res)
const gettt=Res?.msg?.creadit;
console.log(gettt)

console.log(Credits+" this usecontext credit")

const [file, setImges] = useState("");
const [True, setTrue] = useState(true);
function fileImage(e) {
  const values=      e.target.files[0]
setImges(values)
setTrue(false)
}
console.log(file==true )

console.log(file)
  return (
    <div className='bg-amber-900'>
   <nav className='  flex  items-center justify-between  '>

<div className=' text-2xl ml-3 '>
<NavLink to={"/"} className={"move"} style={({isActive})=>{

return{color:isActive ?"red":"white",}
        } } >Home</NavLink>
</div>
<div className=' '>
<ul className='flex  uppercase  mb-7 mr-6 md:items-center'>

    <li className=''>
        <NavLink to={"/"} style={({isActive})=>{

return{color:isActive ?"red":"white",}
        } } >Home</NavLink>
    </li>

    <li className='px-6'> 
        <NavLink to={"/price"}  style={({isActive})=>{

return{color:isActive ?"red":"white",}
        } }>price</NavLink>
    
    </li>
  {isLogin ? 
(

    <>
    
   <li className='bg-gray-300  p-2 my-2 rounded-3xl'> CREDIT LEFT: { gettt||Loginss} </li>
  
<li className='mx-4'>{Nama}</li>
    
    <li>  <NavLink to={"/logout"} className={"no-underline"}  style={({isActive})=>{
   
    {file && (
        <img
          src={URL.createObjectURL(file)}
          alt="preview"
          style={{ width: "100px", marginTop: "10px",height:"70px" }}
        />
      )}


      <input type="file" name="imgs" id=""onChange={fileImage} style={True == true ? {  display: "block"} :     {  display: "none"} } />
     
return{color:isActive ?"white":"Lightblue",textDecoration:"none"}
        } }  > logout</NavLink></li></>
      
      )
 : 
 (

  
   <><li>
                  <NavLink to={"/login"}  className={"mx-3"}  style={({isActive})=>{

return{color:isActive ?"white":"Lightblue",textDecoration:"none"}
        } }> lOGIN</ NavLink>
                </li>
                
                <li>
                    <NavLink to={"/reigster"}   style={({isActive})=>{

return{color:isActive ?"white":"Lightblue",textDecoration:"none"}
        } }>Register</NavLink>
                  </li></>
  
  )}

<div>


</div>
</ul>




</div>
</nav>

    </div>
  )
}

export default Navbar
