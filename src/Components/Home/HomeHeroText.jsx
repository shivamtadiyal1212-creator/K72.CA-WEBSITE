import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
    return (
        <div className='flex flex-col text-6xl font-[font1] pt-5 text-center'>
            <div className='text-[9.5vw] flex items-center justify-center uppercase leading-[8vw]'>
                L'étincelle
            </div>
            <div className='text-[9.5vw] flex items-start justify-center uppercase leading-[8vw]'>
                qui
                <div className='h-[7vw] w-[16vw] rounded-full  overflow-hidden'><Video />
                </div>
                génère
            </div>
            <div className='text-[9.5vw] uppercase flex items-center justify-center leading-[8vw]'>
                la créativité
            </div>
        </div>
    )
}

export default HomeHeroText