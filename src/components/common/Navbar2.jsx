import React from 'react'
import { Link } from 'react-router-dom'

const Navbar2 = () => {
  return (
    <div className='bg-amber-100 w-full h-14 flex flex-row items-center pl-8'>
      <div className='services flex flex-row text-black text-md gap-8'>
        <div className='you text-amber-100'>you</div>
        <div>
          <Link to='/movies' className='hover:underline'>Movies</Link>
        </div>
        <div>
          <a href='/events' className='hover:underline'>Events</a>
        </div>
        <div>
          <a href='/plays' className='hover:underline'>Plays</a>
        </div>
        <div>
          <a href='/sports' className='hover:underline'>Sports</a>
        </div>
        <div>
          <a href='#' className='hover:underline'>Activities</a>
        </div>
      </div>
    </div>
  )
}

export default Navbar2
