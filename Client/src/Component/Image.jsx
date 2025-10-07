import React, { useState,useEffect } from 'react'
import img from "../assets/poki2.jpeg"
import axios from "axios"
import { useAuth } from './content/Auth.jsx'
import { Navigate, useNavigate } from 'react-router-dom'
import Spinner from "react-bootstrap/Spinner";

import { ClipLoader } from "react-spinners";
import { toast } from 'react-toastify'
const Image = () => {
  const [Imges, setImges] = useState("");
const [isImage, setisImage] = useState(false);
const [Search, setSearch] = useState("");
const [True, setTrue] = useState(false);
const naviagte=useNavigate()

const {Token}=useAuth()


function Spinner(params) {
  setTrue(true)
  setisImage(true)
  toast.success("wait for img genrated")
}

function getAntoher(params) {
  setisImage(false)
  setTrue(false)
}


async  function daad(s) {
  s.preventDefault()
  console.log(Search)
  try {
   const response = await fetch("http://localhost:3000/imges/genrate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `${Token}`, // ✅ fixed
      },
      body: JSON.stringify({ prompt: Search }), // ✅ fixed
    });
    
    if (!response.ok) {
      console.log("Error:", response.status);
      return;
    }
    const data = await response.json();
    console.log("API Response:", data);

    if (data.success) {
       setImges(data.resultImges); // ✅ save image
      setisImage(true);
 toast.success(data.msg)
    }else{
 toast.error(data.msg)
if (data.credits==0) {
  naviagte("/pricess")
}
    }
     

  } catch (error) {
    console.log(error + "error of response")
  }

}

  return (
    <>

      <div className='w-full h-screen flex justify-center items-center'>
{/* {isImage && <img src={Imges} alt="Generated" />}


{isImage ?
<div>


 <button className='mx-5 bg-amber-300' onClick={()=> setisImage(true)}>Get Antoher</button>
<a href={Imges} download={Imges}>Download</a>
 </div>
:

<div>
  <form  onSubmit={daad}   >
  <input type="text" value={Search} className='bg-amber-500 mx-3'onChange={(e)=> setSearch(e.target.value)}  /><input type="submit" value="sumbit"  className='bg-amber-200 p-3' />
 </form>
 </div>

} */}    
{isImage ? <div className="flex flex-col items-center">
  
          <img src={Imges} alt="Generated" className="max-w-md rounded-lg" />
          <div className="mt-3 flex gap-3">
            <button
              className="bg-white text-black px-4 py-2"
              onClick={getAntoher }
            >
              Get Another
            </button>
            <a href={Imges} download="generated.png" className="bg-black text-white px-4 py-2">
              Download
            </a>
          </div>
        </div> :
        
        
        <div>
  
        <img src={img}  alt=""className='w-60 h-60 m-auto my-4 '   />
      {True &&     <div className='flex justify-center' >
          <ClipLoader color="#36d7b7" size={60} />
        </div>}
        <form onSubmit={daad} className="mb-5">
            <input
              type="text"
              value={Search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-gray-400 text-white w-90  p-2"
              placeholder="Enter prompt..." />
            <button type="submit"   onClick={Spinner} className="bg-black text-white p-2 w-30  ">
              Generate
            </button>
          </form> </div>}
  {/* <form onSubmit={daad} className="mb-5">
        <input
          type="text"
          value={Search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-amber-500 mx-3 p-2"
          placeholder="Enter prompt..."
        />
        <button type="submit" className="bg-amber-200 p-3">
          Generate
        </button>
      </form>

      {isImage && (
        <div className="flex flex-col items-center">
          <img src={Imges} alt="Generated" className="max-w-md rounded-lg" />
          <div className="mt-3 flex gap-3">
            <button
              className="bg-amber-300 px-4 py-2"
              onClick={() => setIsImage(false)}
            >
              Get Another
            </button>
            <a href={Imges} download="generated.png" className="bg-green-300 px-4 py-2">
              Download
            </a>
          </div>
        </div>
      )} */}
      </div>
    </>
  )
}

export default Image
