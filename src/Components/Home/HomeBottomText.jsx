import React from 'react'
import { Link } from 'react-router'

const HomeBottomText = () => {
  return (
    <div className='font-[font2] flex items-center justify-center gap-5 '>
        <div className='border-3 hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-34 flex items-center px-10 border-white rounded-full uppercase leading-loose '>
            <Link className='text-[6vw] mt-6' to="/project" >Projets</Link>
        </div>
         <div className='border-3 lg:h-34 hover:border-[#D3FD50] hover:text-[#D3FD50] flex items-center px-10 border-white rounded-full uppercase leading-loose'>
            <Link className='text-[6vw] mt-6' to="/agence" >Agence</Link>
        </div>
   
    </div>
  )
}

export default HomeBottomText