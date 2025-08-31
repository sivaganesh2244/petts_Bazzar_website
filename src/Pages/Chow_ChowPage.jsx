import React from 'react'
import images from '../asstets/data'
import '../App.css'

const Chow_ChowPage = () => {
  const Chow_Chow=images[0].Chow_Chow
  return (
    <div className='xx'>
      <div className='heading'>
      <h1 >  Chow_Chow's</h1>
      </div> 
      

      {Array.isArray(Chow_Chow)&&Chow_Chow.map((i)=>(
         <div className='pageContainer'>
            <div className='Pages'>
            <img src={i.src}/>
            <h4> age :{i.age}</h4>
            <h4>colour:{i.colour}</h4>
            <h4>contact :<a href='#'>  {i.contact}</a></h4>
          </div>
        </div>

      ))}
    </div>
  )
}

export default Chow_ChowPage
