import React, { useState } from 'react'
import '../../src/App.css'
import {ueeState} from 'react'
import {useNavigate} from 'react-router-dom'
import Body from '../Components/Body'
const Login = () => {
  const [email,setEmail]=useState('');
  const [passward,setPassword]=useState('');
  const [conformpassward,setconformpassward]=useState('');
  const Navigate=useNavigate();
  const handlesinein=(e)=>{
    e.preventDefault();
    setEmail('');
    setPassword('');
    setconformpassward('');
    Navigate('/')

  }
  
  

  return (
    <form onSubmit={handlesinein}>
        <div className="container">
          <h1>login</h1>
          <div className='login'>
        
          <h4>Email id :</h4>
          <input type="email" value={email}  onChange = {(e)=>{setEmail(e.target.value)}}placeholder='email@gmail.com' />
            <h4>passward :</h4>
          <input type="password" value={passward} onChange={(e)=>{setPassword(e.target.value)}} placeholder='password' />
          <h4>Conform passward :</h4>
          <input type="password" placeholder='Conform password' value={conformpassward} onChange={(e)=>{setconformpassward(e.target.value)}} />
          <div><button className='logbutton' type='submit' >Login</button></div>
          
        
          
          </div> 
    </div>
    </form>
  )
}

export default Login
