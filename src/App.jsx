import { BrowserRouter, Route, Routes } from "react-router-dom"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./screens/Home"
import Login from "./screens/Login"
import SignUp from "./screens/SignUp"
import { useState } from "react";


const App = () => {
   const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [isForm, setIsForm]= useState(false)
    const checkLogin =()=>{
      setIsLoggedIn(!isLoggedIn)
    }
    const checkForm = ()=>{
      setIsForm(!isForm)
    }
   
  return (
    <>
      <BrowserRouter>
      <ToastContainer position="top-right"/>
         {isLoggedIn?(<Home checkLogin={checkLogin}/>):(isForm?(<Login checkLogin={checkLogin} checkForm={checkForm}/>):(<SignUp checkForm={checkForm}/>))}
      </BrowserRouter> 
     
    </>
  )
}

export default App