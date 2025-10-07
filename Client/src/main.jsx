import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from './Component/content/Auth.jsx'
import { ToastContainer } from 'react-toastify'
import {  Provider as ReduxProvider } from 'react-redux'
import { store } from './Component/Redux/Store.js'
createRoot(document.getElementById('root')).render(
    
  <StrictMode>
     <Provider>
<ReduxProvider store={store}>
    <App />
      <ToastContainer 
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="colored"

/></ReduxProvider>
</Provider>
  </StrictMode>,

)
