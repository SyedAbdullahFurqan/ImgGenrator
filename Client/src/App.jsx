import { useState } from 'react'

import './App.css'
import {createBrowserRouter, RouterProvider}from "react-router-dom"
import Single from './Component/Single'
import {Price} from './Component/Price'
import Home from './Component/Home'
import Image from './Component/Image'
import Contact from './Component/Contact'
import Login from './Component/Login'
import { Logout } from './Component/Logout'

  const routers= createBrowserRouter([
    {path:"/",element:<> <Single/> </>,


children:[
  
  {path:"/price",element:<><Price/></>},
 {path:"/",element:<> <Home/> </>},
 {path:"/img",element:<> <Image/> </>},

 {path:"/reigster",


element: <>  <Contact/>  </> 
},

      
{path:"/login",


element: <> <Login/> </> 
},
      
{path:"/logout",


element: <>  <Logout/> </> 
}
]
    }
  

  
  ])


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <RouterProvider router={routers}>


     </RouterProvider>
  
    </>
  )
}

export default App
