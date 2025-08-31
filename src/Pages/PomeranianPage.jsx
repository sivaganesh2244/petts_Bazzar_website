import React from 'react'
import images from '../asstets/data'
import '../App.css'
const PomeranianPage = () => {
  const Pomeranian=images[0].Pomeranian
  return (
   <div className='xx'>
    <div className='heading'>
      <h1 > Pomeranian</h1>
      </div> 
        {Array.isArray(Pomeranian)&&Pomeranian.map((i)=>(
         <div className='pageContainer'>
          <div className='Pages' >
                  <img src={i.src}/>
                  <h4> age :{i.age}</h4>
                  <h4> colour :{i.colour}</h4>
                  <h4>contact :<a href='#'>{i.contact}</a></h4>
          </div>

        </div>

      ))}
    </div>
  )
}

export default PomeranianPage
