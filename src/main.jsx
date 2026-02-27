import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import '/Home.css'
// import Home from './home/Home'
import App from './App'
import './App.css'
// import Login from './login/Login'
// import Signup from './signup/Signup'


createRoot(document.getElementById('root')).render(
  <StrictMode>

    <App/>

  </StrictMode>,
)
