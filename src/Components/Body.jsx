import React from 'react'
import cat from '../asstets/Cat1.jpg'
import Chow_Chow3 from '../asstets/Chow_Chow3.jpg'
import Chow_Chow1 from '../asstets/Chow_Chow1.jpg'
 import cat2 from '../asstets/Cat5.jpg'
 import Rottweilers2 from '../asstets/Rottweilers2.jpg'
 import Rottweilers3 from '../asstets/Rottweilers3.jpg'
 import Pugs from '../asstets/Pugs2.jpg'
 import Pomeranian from '../asstets/Pomeranian3.jpg'

 import Footer from './Footer'
 import Navbar from './Navbar'
 import Banner from './Banner'
import Navigation from './Navigation'
import '../../src/App.css'
 

// import cat from '../asstets/cat1.jpg'

const Body = () => {

  
  return (
    <div className='body'>
      <Navbar/>
      <Banner/>
      <Navigation/>


{/* card1 */}
      <div className='card'>
        <img src={cat}/>
         <h1 className='content'>Name :Cat</h1>
         <h3 className='content'>Age :11 Months</h3>
         <h3 className='content'>Contact : <a href='#'>9988776655</a></h3>
      </div> 

{/* card2 */}
      <div className='card'>
        <img src={cat2}/>
         <h1 className='content'>Name :Cat</h1>
         <h3 className='content'>Age :06 Months</h3>
         <h3 className='content'>Contact :<a href='#'>9988776655</a></h3>
      </div> 

{/* card3 */}
      <div className='card'>
        <img src={Chow_Chow3}/>
         <h1 className='content'>Name :Cat</h1>
         <h3 className='content'>Age :03 Months</h3>
         <h3 className='content'>Contact :<a href='#'>9988776655</a></h3>
      </div> 
{/* card4 */}
      <div className='card'>
        <img src={Chow_Chow1}/>
         <h1 className='content'>Name :Cat</h1>
         <h3 className='content'>Age :14 Months</h3>
         <h3 className='content'>Contact :<a href='#'>9988776655</a></h3>
      </div> 
{/* card5 */}
      <div className='card'>
        <img src={Rottweilers2}/>
         <h1 className='content'>Name :Cat</h1>
         <h3 className='content'>Age :19 Months</h3>
         <h3 className='content'>Contact :<a href='#'>9988776655</a></h3>
      </div> 
{/* card6 */}
      <div className='card'>
        <img src={Rottweilers3}/>
         <h1 className='content'>Name :Cat</h1>
         <h3 className='content'>Age :07 Months</h3>
         <h3 className='content'>Contact :<a href='#'>9988776655</a></h3>
      </div> 
{/* card7 */}
      <div className='card'>
        <img src={Pugs}/>
         <h1 className='content'>Name :Cat</h1>
         <h3 className='content'>Age :12 Months</h3>
         <h3 className='content'>Contact :<a href='#'>9988776655</a></h3>
      </div> 
{/* card8 */}
      <div className='card'>
        <img src={Pomeranian}/>
         <h1 className='content'>Name :Cat</h1>
         <h3 className='content'>Age :18 Months</h3>
         <h3 className='content'>Contact :<a href='#'>9988776655</a></h3>
      </div> 
      <Footer/>
    </div>
  )
}

export default Body
