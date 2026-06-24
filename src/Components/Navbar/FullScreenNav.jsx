import { useGSAP } from '@gsap/react';
import React, { useContext } from 'react'
import gsap from 'gsap'
import { Timeline } from 'gsap/gsap-core.js'
import { useRef } from 'react'
import { useLocation } from 'react-router'
import  { NavBarContext } from '../../Context/NavContext';

const FullScreenNav = () => {
    const fullScreenRef = useRef(null)
    const fullNavLinksRef = useRef(null)
    const [NavOpen,setNavOpen] = useContext(NavBarContext)
    const tl = gsap.timeline();
    function UseAnimation(){
         tl.to('.fullscreenav',{
                display:"block",
            })
        tl.to(".stairing", {
            // delay:3,
            height:"100%",
            stagger: {
                amount: -0.4
            },
        })
        tl.to(".link",{
            opacity:1,
            rotateX:0,
             stagger: {
                amount: -0.3
            },
        })
       tl.to('.navLink',{
        opacity:1,
       })
    }
     function UseAnimationReverse(){
        const tl = gsap.timeline();
           tl.to(".link",{
            opacity:0,
            rotateX:90,
             stagger: {
                amount: 0.3
            },
        })
        tl.to(".stairing", {
            // delay:3,
            height:0,
            stagger: {
                amount: 0.2
            },
        })
       tl.to('.navLink',{
        opacity:0,
       })
        gsap.to('.fullscreenav',{
                display:"none",
                delay:1,
            })
    }
 
    useGSAP(()=>{
        if(NavOpen){
           
            UseAnimation()
        }else{
          
            UseAnimationReverse()
        }
    },[NavOpen])
    return (
        <div id='fullscreennav'ref={fullScreenRef} className='fullscreenav hidden text-white h-screen z-[60] w-full overflow-auto fixed inset-0'>
            <div  className='h-screen w-full fixed '>
                <div className='h-screen flex w-full'>
                    <div className='stairing  h-full w-1/5 bg-black'></div>
                    <div className='stairing h-full w-1/5 bg-black'></div>
                    <div className='stairing  h-full w-1/5 bg-black'></div>
                    <div className='stairing h-full w-1/5 bg-black'></div>
                    <div className='stairing h-full w-1/5 bg-black'></div>
                </div>
            </div>
            <div ref={fullNavLinksRef} className='relative'>
                <div className=' navLink flex w-full justify-between py-3  items-start'>
                    <div className='h-13 w-36 '>
                        <svg className='fill-white h-full w-full ' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44">
                            <path fillRule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                        </svg>
                    </div>
                    <div onClick={()=>{
                        setNavOpen(false)
                    }} className='box h-32 w-32 relative mx-2 cursor-pointer'>
                        <div className=' cut h-44 w-0.5 -rotate-45 origin-top absolute bg-white '></div>
                        <div className=' cut h-44 w-0.5 right-0 rotate-45 origin-top absolute bg-white '></div>
                    </div>
                </div>
                <div>
                    <div className='link origin-top border-y relative flex justify-center overflow-hidden border-white '>
                        <h1 className='font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 heading'>Projets</h1>
                        <div className=' moveLink absolute top-0 flex text-black  bg-[#D3Fd50]'>
                            <div className='moveX flex items-center'>
                                <h2 className=' whitespace-nowrap font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 '>Pour Tout vior</h2>
                                <img className='h-28  w-60 object-cover p-3 rounded-full shrink-0' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                                <h2 className=' whitespace-nowrap font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 '>Pour Tout vior</h2>
                                <img className='h-28  w-60 object-cover p-3 rounded-full shrink-0' src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" alt="" />
                            </div>
                            <div className='moveX flex items-center'>
                                <h2 className=' whitespace-nowrap font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 '>Pour Tout vior</h2>
                                <img className='h-28 w-60 object-cover p-3 rounded-full shrink-0' src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b" alt="" />
                                <h2 className=' whitespace-nowrap font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 '>Pour Tout vior</h2>
                                <img className='h-28  w-60 object-cover p-3 rounded-full shrink-0' src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c" alt="" />
                            </div>
                        </div>
                    </div>
                    <div className='link origin-top border-y relative flex justify-center overflow-hidden border-white  '>
                        <h1 className='font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 heading'>Agence</h1>
                        <div className=' moveLink absolute top-0 flex  text-black bg-[#D3Fd50]'>
                            <div className=' moveX flex  items-center'>
                                <h2 className=' whitespace-nowrap font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 '>Pour Tout Savior</h2>
                                <img className='h-28  w-60 object-cover p-3 rounded-full shrink-0' src="https://k72.ca/images/teamMembers/PLP_640x280.jpg?w=640&h=290&s=e675a180832a690a53a22b25ea7fa365" alt="" />
                                <h2 className=' whitespace-nowrap font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 '>Pour Tout Savior</h2>
                                <img className='h-28  w-60 object-cover p-3 rounded-full shrink-0' src="https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec" alt="" />
                            </div>
                            <div className=' moveX flex items-center'>
                                <h2 className=' whitespace-nowrap font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 '>Pour Tout Savior</h2>
                                <img className='h-28  w-60 object-cover p-3 rounded-full shrink-0' src="https://k72.ca/images/teamMembers/PLP_640x280.jpg?w=640&h=290&s=e675a180832a690a53a22b25ea7fa365" alt="" />
                                <h2 className=' whitespace-nowrap font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 '>Pour Tout Savior</h2>
                                <img className='h-28  w-60 object-cover p-3 rounded-full shrink-0' src="https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec" alt="" />
                            </div>
                        </div>
                    </div>
                    <div className='link origin-top border-y relative flex justify-center overflow-hidden border-white  '>
                        <h1 className='font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 heading'>Contact</h1>
                        <div className=' moveLink absolute top-0 flex  text-black bg-[#D3Fd50]'>
                            <div className=' moveX flex  items-center'>
                                <h2 className=' whitespace-nowrap font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 '>Pour Tout Savior</h2>
                                <img className='h-28  w-60 object-cover p-3 rounded-full shrink-0' src="https://k72.ca/images/teamMembers/PLP_640x280.jpg?w=640&h=290&s=e675a180832a690a53a22b25ea7fa365" alt="" />
                                <h2 className=' whitespace-nowrap font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 '>Pour Tout Savior</h2>
                                <img className='h-28  w-60 object-cover p-3 rounded-full shrink-0' src="https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec" alt="" />
                            </div>
                            <div className=' moveX flex items-center'>
                                <h2 className=' whitespace-nowrap font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 '>Pour Tout Savior</h2>
                                <img className='h-28  w-60 object-cover p-3 rounded-full shrink-0' src="https://k72.ca/images/teamMembers/PLP_640x280.jpg?w=640&h=290&s=e675a180832a690a53a22b25ea7fa365" alt="" />
                                <h2 className=' whitespace-nowrap font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 '>Pour Tout Savior</h2>
                                <img className='h-28  w-60 object-cover p-3 rounded-full shrink-0' src="https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec" alt="" />
                            </div>
                        </div>
                    </div>
                    <div className='link origin-top border-y border-white flex justify-center overflow-hidden relative'>
                        <h1 className='font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 heading'>Blogue</h1>
                        <div className=' moveLink absolute top-0 flex text-black bg-[#D3Fd50]'>
                            <div className=' moveX flex  items-center '>
                                <h2 className=' whitespace-nowrap font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 '>Lire Les Articles</h2>
                                <img className='h-28  w-60 object-cover p-3 rounded-full shrink-0' src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a" alt="" />
                                <h2 className=' whitespace-nowrap font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 '>Lire Les Articles</h2>
                                <img className='h-28  w-60 object-cover p-3 rounded-full shrink-0' src="https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif" />
                            </div>
                            <div className=' moveX flex items-center'>
                                <h2 className=' whitespace-nowrap font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 '>Lire Les Articles</h2>
                                <img className='h-28  w-60 object-cover p-3 rounded-full shrink-0' src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a" alt="" />
                                <h2 className=' whitespace-nowrap font-[font2] text-[8vw] uppercase leading-[0.8] text-center pt-3 '>Lire Les Articles</h2>
                                <img className='h-28  w-60 object-cover p-3 rounded-full shrink-0' src="https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FullScreenNav