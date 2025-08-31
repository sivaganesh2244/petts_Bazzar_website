import React from 'react'
import images from '../asstets/data'
import '../App.css'

const CatPage = () => {
  const cat=images[0].cat;
  return (
    <div className='xx'>
     
     <div className='heading'>
      <h1 >  Cat's</h1>
      </div> 
      
     

      {Array.isArray(cat)&&cat.map((i)=>(
         <div className='pageContainer'>
           <div className='Pages'>
              <img src={i.src}/>
              <h4>age :{i.age}</h4>
              <h4>Colour :{i.colour}</h4>
              <h4>Contact Num :<a href='#'>{i.contact}</a></h4>
            </div>
       </div>

      ))}
      
    </div>
  )
}

export default CatPage

