import React from 'react'
import pokimon from "../assets/poki2.jpeg"
import lionn from "../assets/generated.png"
import { NavLink } from 'react-router-dom'
import react from "../assets/react.svg"
import { IoEye } from "react-icons/io5";
import { IoDownloadOutline } from "react-icons/io5";
import { IoEyedropSharp } from "react-icons/io5";
import { useAuth } from './content/Auth.jsx';
import { toast } from 'react-toastify'


const Home = () => {
 const {isLogin}= useAuth()


    return(
        <><section className="w-full h-screen flex justify-center items-center mt-4">
            <div className="text-center ">
                <h1 className='text-3xl uppercase my-4'>turn  text into</h1>
                <h1 className=' text-3xl uppercase'>
                    <span className='text-blue-400 text-3xl uppercase '>Image</span> in second
                </h1>
                <p className='mt-4 w-100 sm:w-full'>
                  Transform your thoughts into art with our AI Text-to-Image Generator! Describe anything — from futuristic worlds to dreamlike portraits
                </p>
          
{isLogin ?      <NavLink to={"/img"}>   <button className='py-2 px-4 w-42 bg-black text-blue-50 mt-6'>Generate Images</button>
 </NavLink> :    
 <NavLink to={"/login"}>        
<button className='py-2 px-4 w-42 bg-black text-blue-50 mt-6 ' onClick={ ()=> toast.error("login first")}>Generate Images</button>
             </NavLink>      }
<div className='grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1  place-items-center-safe mt-6'>
                    <img src={pokimon} alt="" className='w-30 h-30 sm:w-50 sm:h-50  mx-2' />
                    <img src={lionn} alt="" className='w-30 h-30  sm:w-50 sm:h-50' />
                    <img src={pokimon} alt="" className='w-30 h-30  sm:w-50 sm:h-50  mx-2' />
                    <img src={lionn} alt="" className='w-30 h-30  sm:w-50 sm:h-50  mx-2' />
                </div>
            </div>
        </section><section className='w-full h-screen grid place-content-center mt-4'>
                <h1 className='text-center text-4xl '>Create Images </h1>
                <p className='text-center mt-4 '>Meet the future of creativity — AI-Powered Text-to-Image Generation. </p>
                <div className='grid grid-cols-1 md:grid-cols-2 mt-7'>

                    <div className='place-self-center-safe'>
                        <img src={pokimon} alt="" className='w-50 h-50 sm:w-70 sm:h-70 ' />
                    </div>

                    <div className='mx-4   '>
                        <h1 className='my-4 text-4xl mx-3 '>Introducing the Ai-Powered text To Imges</h1>
                        <p className='mt-6 mx-5'>Meet the future of creativity — AI-Powered Text-to-Image Generation. Designed for artists, developers, and dreamers, this smart tool converts your written descriptions into beautiful, realistic visuals instantly. Bring your stories, concepts, and designs to life with the power of AI.</p>
                        <p className='mt-4 mx-5' >Turn your words into art with our AI Text-to-Image Creator! Type any idea, scene, or dream, and watch as artificial intelligence transforms it into a breathtaking image within seconds. From futuristic cities to fantasy landscapes — if you can imagine it, our AI can create it.</p>

                    </div>

                </div>

            </section><section className='w-full h-screen grid place-content-center'>
                <h1 className='text-center text-3xl'>How it Works</h1>
                <p className='text-center mt-2'>Lorem ipsum dolor sit amet.</p>
                <div className='flex  border-2 p-5 mx-3  my-5 rounded-2xl'>
                    <IoEye className='mt-2 mx-2  text-2xl w-11 h-9 px-2 rounded-2xl bg-blue-300' />

                    <div className='ms-4'>
                        <h3>Describe Your Visoin</h3>
                        <p>Meet the future of creativity — AI-Powered Text-to-Image Generation. Designed for artists, developers, and dreamers, this smart tool.</p>
                    </div>


                </div>

                <div className='flex border-2 p-5 my-5  mx-3 rounded-2xl '>
                    <IoEyedropSharp className='mt-2 mx-2  text-2xl w-11 h-9 px-2 rounded-2xl bg-blue-300' />

                    <div className='ms-4'>
                        <h3>Editing</h3>
                        <p>Turn your words into art with our AI Text-to-Image Creator! Type any idea, scene, or dream, .</p>
                    </div>


                </div>
                <div className='flex border-2 p-5 my-5  mx-3 rounded-2xl '>
                    <IoDownloadOutline className='mt-2 mx-2  text-2xl w-11 h-9 px-2 rounded-2xl bg-blue-300' />

                    <div className='ms-4'>
                        <h3>Download the Images</h3>
                        <p>Download now and start creating magic with your words!.</p>
                    </div>


                </div>

            </section></> 
        )}

export default Home
