import React from 'react'
import images from '../asstets/data'
import '../App.css'

const LabradorPage = () => {
  const Labrador=images[0].Labrador
  return (
    <div className='xx'>
       <div className='heading'>
      <h1 >Labrador</h1>
      </div> 
     
      {Array.isArray(Labrador)&&Labrador.map((i)=>(
         <div className='pageContainer'>
          <div className='Pages'>
              <img src={i.src}/>
              <h4> age :{i.age}</h4>
              <h4> colour :{i.colour}</h4>
              <h4> contact :<a href='#'>{i.contact}</a></h4>
            </div>
        </div>

      ))}
    </div>
  )
}

export default LabradorPage
