import React, { useState } from 'react'

import { data, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from './content/Auth'
import { toast } from 'react-toastify'

function Contact() {
const {store,Nama}=useAuth()
const model={name:'',email:"",password:""}
  const [Inp, setInp] = useState(model)

const navis=useNavigate()
//localStorage.getItem("token")


/*
  const [Toggle, setToggle] = useState({
color:"white",
backgroundColor:"black"
  })



function edit(params) {setChange(!Change) 
  if (Toggle.color==="white") {
    setToggle({
      color:"black",
backgroundColor:"white"
    })
  } else {
     setToggle({
      color:"white",
backgroundColor:"black"
    })
 }
}

*/

  const [Change,setChange] = useState(true)
function hand(e) {
setInp({
  ...Inp,
  [e.target.name]:e.target.value
})
}

  
function con(d) {
  d.preventDefault();
  setInp(
{name:"",email:"",password:""}
  )

const res=  fetch("http://localhost:3000/notes/about",
  
  {
    
    method:"post",

    headers:{

"Content-Type":"application/json",

    },

    body:JSON.stringify(Inp)
  }


)

res.then(response => response.json()).then( data =>{
  
store(data.token)
  toast.success(JSON.stringify(data.msg))
  console.log(data) })
navis("/login")
console.log(Inp)


}


/*
const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()
*/

const onSubmit=(s) =>{

 
console.log(s)
}

return (
    <>



{/*
<div>

<form action="" onSubmit={handleSubmit(onSubmit)} >
<label htmlFor="">Name</label>
<input {...register("name",{required: {value:true,message:"this is requierd"},minLength:{value: 5 , message :"min length is 5"},maxLength:{value:11, message:"max length is 11"}  }) } type="text" name='name'  />

{errors.name && <div>{errors.name.message}</div>}
<label htmlFor="">passawrord</label>
<input {...register("password",{required: {value:true,message:"this is requierd"},minLength:{value: 3 , message :"min length is 3"},maxLength:{value:7, message:"max length is 7"}  }) } type='password'name='password' />
{errors.password && <div>{errors.password.message}</div>}
<input type="submit" value="sumbit" />
<br /> <br />
</form>

</div>
*/}

<div className='grid grid-cols-2 w-full h-full'>

    

<div className='bg-gray-700 w-full h-screen flex flex-col justify-center items-center text-center'>

<h4 className=' text-3xl font-medium font-sans uppercase my-4 text-cyan-300'>Furqna Technaical</h4>
<h3 className=' font-medium font-sans uppercase my-4 text-white'> To ExPOLORE OUR NEWS <span>Register</span> </h3>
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

<div className=' text-center '>
<h1 className='text-cyan-300 mt-4'>Register</h1>

<h3 className='mt-10' >Welcome back. Please enter your details.</h3>
</div>

<form  onSubmit={con}  className='px-6 py-5 text-center  my-20'>

<div className='my-3 w-90 text-amber-50'>Name</div>
<input type="text" name='name'className='bg-white w-70 p-2 my-6' value={Inp.name} onChange={hand} />


<div className=' my-3 w-90 text-amber-50'>Email</div>
<input type="email" name='email'className='bg-white w-70 p-2 my-6' value={Inp.email} onChange={hand}/>



<div className=' my-3 w-90 text-amber-50'>Password</div>
<input type="password" name='password'className='bg-white w-70 p-2 my-6' value={Inp.password} onChange={hand}/>



<div>
<button type="submit" className='mt-6 cursor-pointer bg-white w-70 py-2 rounded-2xl' >Register</button>
<div className='flex justify-center mt-4'>
<p className=' text-white'>If you have account</p> <a href="/login"  className='text-white ms-4 underline'>  Login</a>
</div>

</div>


</form>
      </div>

</div>




{/*
<div className="toggle">
*Change 
  ?<button style={{ color:"white",
backgroundColor:"black"}} onClick={edit}>dark</button>
   : <button style={{ color:"black",
backgroundColor:"white"}} onClick={edit}>light</button>}
{Change
?<body style={{ color:"black",
backgroundColor:"white"}} >
  
</body>

:</div>
<body style={{ color:"white",
backgroundColor:"black"}} ></body>
*/} 

    </>
  )
}

export default Contact
