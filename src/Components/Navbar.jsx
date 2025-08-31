import React from 'react'
import { useNavigate } from 'react-router-dom'

import About from '../Pages/About'
import Contact from '../Pages/Contact'
import Login from '../Pages/Login'


import '../App.css'
const Navbar = () => {
    const navigate=useNavigate();
  
  return (
    <div className='navbar'>
        <h1>Petts Bazzar</h1>
        <div className='nav-items'>
               
            <a onClick={()=>navigate('./About')} src={About}>About</a> 
            <a onClick={()=>navigate('./Contact')} src={Contact}>Contact</a> 
            <a onClick={()=>navigate('./Login')} src={Login}>Login</a>
            </div>
      
    </div>
  )
}

export default Navbar
