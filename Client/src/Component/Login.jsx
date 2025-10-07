
import React, { useState } from 'react'
import { data, Navigate, useNavigate, useNavigation } from 'react-router-dom';
import { useAuth } from './content/Auth';
import{toast}from 'react-toastify'
import { useDispatch } from 'react-redux';
import { Credits } from './Redux/Slice/Action';
const Login = () => {
const {store,Nama}=useAuth()
//const namas=admins()
  const diss=useDispatch()

const navigate= useNavigate();
const [Error, setError] = useState("credits");

const [Input, setInput] = useState({email:"",password:""});

function field(e) {
        setInput({
...Input,
[e.target.name]:e.target.value

})
}

console.log(Error)
async  function  loginsed(l) {


l.preventDefault()
try {
  
const chech= await fetch("http://localhost:3000/notes/login",
  
  {
    
    method:"post",

    headers:{

"Content-Type":"application/json",

    },

    body:JSON.stringify(Input)
  }
)
console.log(chech)
if (chech.ok) {
   console.log(chech)

  
 const res= await chech.json()
toast.success("login succesful",JSON.stringify(res.msg))
const crud=res.admin.credits



diss(Credits(crud));
//  setError(res.errors)
  store({names:res.admin.names},res.token,crud)
  

navigate("/")
setInput(

    {
        email:"",
        password:""
    }
)


}



else if (chech.status===400){
  const eror=await chech.json()
  console.log(eror)

  toast.error( JSON.stringify( eror.errors))
  setError(eror.errors)
}

/*
   chech.then(response => response.json()).then( datas => {

 console.log(datas)
  console.log(Error)
  //console.log("name",datas.admin.name,"emial",datas.admin.emails)
   console.log(datas.admin) 


  setError(datas.errors)
  store({names:datas.admin.names},datas.token)
})

*/




} catch (error) {



  console.log("error",error)
}


console.log(Input)

}



// onSubmit={logins}

//  http://localhost:5173/
  return (

    <>


 
    <div className='grid grid-cols-2 w-full h-full'>
   





<div className='bg-gray-700 w-full h-screen flex flex-col justify-center items-center text-center'>

<h4 className=' text-3xl font-medium font-sans uppercase my-4 text-cyan-300'>Furqna Technaical</h4>
<h3 className=' font-medium font-sans uppercase my-4'> To ExPOLORE OUR NEWS <span className='text-cyan-300'>Login first</span> </h3>
<ul className='list-decimal '>

  <li>
    Bookmark your readings.
  </li>

    <li>
    Comment in your favorite post
  </li>
    <li>
  Register in your upcoming contests.
  </li>
</ul>
</div>


<div className=' bg-gray-600 w-full h-screen justify-center '>

<div className=' text-center mt-10'>
<h1 className='text-cyan-300' >Login</h1>

<h3 className='mt-10'>Welcome back. Please enter your details.</h3>
</div>

<form onSubmit={loginsed} className='px-6 py-5 text-center '> 
<div className=' w-100 text-amber-50'>Email</div>
<input type="email" name='email' className='bg-white w-70 p-2 my-6' placeholder='Email'  value={Input.email}  required onChange={field}  />
{  <div>{Error[0 ||1 || 2]||""}</div> }

<div className='  w-100 text-amber-50'>Password</div>
<input type="password"  name='password' className='bg-white w-70 p-2 my-6' placeholder='Password'  value={Input.password}  onChange={field} />
{  <div>{Error[0||1 ||2]|| ""}</div> }
<div>
<button type="submit" className='mt-6 cursor-pointer bg-white w-70 py-2 rounded-2xl' >Login</button>
<p className='mt-5 text-white'>If you don't have account</p> <a href="/reigster"  className='text-white underline'>  Register</a>

</div>
</form>


</div>

    </div>


    </>
  )
}

export default Login
