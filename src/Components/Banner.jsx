import React from 'react'
import '../App.css'
import Image from '../asstets/Bannerimg.jpg'
const Banner = () => {
  return (
    <div className='banner'>
      <div className='bannerContent' >
        <h1>Welcome to the pets Bazzar.Discover a world of love and care,joy with you'r pets all at unbeatable price choose your pets..!</h1>
              <div className="bannerbutton"><button>Shop Now</button> </div>
      </div>
      <div>
      <img className='bannerimg' src={Image} />
      </div>

    </div>
  )
}

export default Banner
