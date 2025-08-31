import React from 'react'
import '../App.css'
import cat from '../asstets/Cat1.jpg'
import Chow_Chow from '../asstets/Chow_Chow2.jpg'
import German from '../asstets/GermanShepherd3.jpg'
import Labrador from '../asstets/Labrador2.jpg'
import Pomeranian from '../asstets/Pomeranian2.jpg'
import Pugs from '../asstets/Pugs1.jpg'
import Rottweilers from '../asstets/Rottweilers1.jpg'


import { useNavigate } from 'react-router-dom'


const Navigation = () => {
  const navigate=useNavigate();
 
  
  return (
    <div>
      <h1 className='h1'>Navigation</h1>
    <div className='navigation'>
      
       <img onClick={()=>navigate('./Cat')} src={cat}/>
       <img onClick={()=>navigate('./Chowchow')} src={Chow_Chow}/>
       <img onClick={()=>navigate('./Germanshepherd')} src={German}/>
       <img onClick={()=>navigate('./Labrador')} src={Labrador}/>
       <img onClick={()=>navigate('./Pomerani')} src={Pomeranian}/>
       <img onClick={()=>navigate('./Pugs')} src={Pugs}/>
       <img onClick={()=>navigate('./Rottweilers')} src={Rottweilers}/>
    </div>
    </div>
  )
}

export default Navigation
