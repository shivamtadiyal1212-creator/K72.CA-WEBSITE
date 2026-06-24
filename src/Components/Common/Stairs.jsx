import React from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Timeline } from 'gsap/gsap-core.js'
import { useRef } from 'react'
import { useLocation } from 'react-router'
const Stairs = (props) => {
  const location=useLocation().pathname;
    const stairRef = useRef(null)
   const pageRef=useRef(null)

    useGSAP(()=>{
       const tl=gsap.timeline();
  tl.to(stairRef.current,{
    display:"block"
  })
  tl.from(".stair",{
    y:"-100%",
    duration:0.5,
    stagger:{
      amount:-0.25
    },
    
  })
  
  tl.to(".stair",{
    y:"100%",
    stagger:{
      amount:0.25
    },
    backgroundColor:"black"
  })
  tl.to(stairRef.current,{
    display:"none"
  })
  tl.to(".stair",{
    y:"0%",
  })
  gsap.from(pageRef.current,{
    opacity:0,
    delay:1.3,
    // scale:1.2,
  })
    },[location])
  return (
    <div>
      <div ref={stairRef} className='h-screen fixed z-10 w-full'>
        <div className='h-screen flex w-full'>
          <div className='stair  h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-black'></div>
          <div className='stair  h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-black'></div>
          <div className='stair h-full w-1/5 bg-black'></div>
        </div>
      </div>
      <div ref={pageRef}>
          {props.children}
      </div>
    </div>
  )
}

export default Stairs