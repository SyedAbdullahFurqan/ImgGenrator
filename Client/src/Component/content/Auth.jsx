import { createContext, useContext, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { Credits } from "../Redux/Slice/Action";

const Auth=createContext()


/*
const [Nama, setNama] = useState( 

        const saad=localStorage.getItem("user")
if(!saad) return null
return JSON.parse(saad)
   );
*/

export const Provider=({children})=>{


const [Token, setToken] = useState(  localStorage.getItem("taken"));
console.log(Token)
const [Credits, setCredits] = useState(null);
const [Loginss, setLoginss] = useState(null);
const [Nama, setNama] = useState(
 localStorage.getItem("user")
)
const [Res, setRes] = useState("");



 const store=(users,token,credit)=>{
const res=users.names
setLoginss(credit)

setToken(token)
 localStorage.setItem("taken",token)



setNama(res)
return localStorage.setItem("user", JSON.stringify(res));


}
const isLogin=!!Token
 console.log(isLogin)

 const logout=()=>{

setToken(null)
//if (Nama) return localStorage.removeItem("users")
localStorage.removeItem("user")
 return localStorage.removeItem("taken")


 

}



const autho= async ()=>{


 const res=await fetch("http://localhost:3000/notes/user",{
method:"GET",
headers:{
Authorization:`Bearer ${Token}`
}

}

)
if (res.ok) {
    console.log(res)
const getting=   await res.json()
 console.log(getting  )
//  diss(Credits(getting.
// creadit))
 console.log(getting.msg.
creadit
 )
 const lefts=getting.msg.
creadit
 setCredits(lefts)
setRes(getting)
}

}





useEffect(() => {
    autho()
}, []);
/*
  useEffect(() => {
    const autho = async () => {
      if (!Token) return;

      try {
        const res = await fetch("http://localhost:3000/notes/user", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${Token}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          setRes(data);
        }
      } catch (err) {
        console.error(err);
      }
    };

    autho();
  }, )
*/



return(
<Auth.Provider value={{logout,store,isLogin,Nama,Res,Token ,Credits ,Loginss}} >
{children}


</Auth.Provider>)

}

export const useAuth=()=>{

 const value= useContext(Auth)

if (!value) {
    throw new Error("auth is used outsied")
}


    return useContext(Auth)
}