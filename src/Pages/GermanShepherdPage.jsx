import React from 'react'
import images from '../asstets/data'
import '../App.css'

const GermanShepherdPage = () => {
  const GermanShepherd=images[0].GermanShepherd
  return (
    <div className='xx'>
      <div className='heading'>
      <h1 > Germashepherd</h1>
      </div> 
        {Array.isArray(GermanShepherd)&&GermanShepherd.map((i)=>(
         <div className='pageContainer'>
            <div className='Pages'>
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

export default GermanShepherdPage
