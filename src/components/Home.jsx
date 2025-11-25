import React from 'react'
import { FaReact } from 'react-icons/fa'
import { IoLogoLinkedin } from 'react-icons/io'
import { RiJavascriptFill } from 'react-icons/ri'
import { SiMongodb, SiTypescript } from 'react-icons/si'
import { ReactTyped } from 'react-typed'
import pic from "../../public/Myphoto.jpeg"

export default function Home() {
  return (
    <>
 <div className="max-w-screen-2xl container mx-auto px-4  my-20">
 <div className='flex flex-col md:flex-row'>
    <div className='md:w-1/2 mt-12 md:mt-24 space-y-2 order-2 md:order-1'>
    <span className='text-xl'>Welcome In My Feed</span>
    <div className='flex space-x-1 text-2xl md:text-4xl'>
    <h1>Hello, I'm a</h1>
    {/* <span className='text-red-700 font-bold'>Frontend Developer</span> */}
        <ReactTyped
        className='text-red-700 font-bold'
          strings={["Developer","Programmer","Coder"]}
          typeSpeed={40}
          backSpeed={50}
          loop={true}

        />
    </div>
    <br/>
    <p className='text-sm md:text-md text-justify'> Frontend Developer with 1 year of experience in building responsive and accessible user interfaces using React.js,
 JavaScript, TypeScript, HTML, CSS, and Tailwind CSS. Skilled in creating modular and reusable components, inte
grating REST APIs, and managing client-side state efficiently. Experienced with Node.js, Docker, and Kubernetes to
 support smooth development workflows. A detail-oriented team player familiar with Git and Agile practices, focused on
 improving UI performance and maintainability</p>
    <br/>
    
<div className='flex flex-col md:flex-row space-y-6 md:space-y-0 justify-between icon center'>
    <div className='space-y-2 '>
        <h1 className='font-bold'>Available on</h1>
        <ul className='flex space-x-5'>
            <li >
            <a href="https://www.linkedin.com/in/dhamini-j/"  target="_blank">
           
            <IoLogoLinkedin  className='text-2xl cursor-pointer'/>
             </a></li>
           
        </ul>
    </div>
    <div className='space-y-2'>
        <h1 className='font-bold'>Currently working on</h1>
       <div className='flex space-x-5'>
        <FaReact className='rext-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]'/>
        <RiJavascriptFill />
        <SiTypescript />
        <SiMongodb/>

       </div>
    </div>
    </div>

    </div>
    <div className='md:w-1/2 md: ml-48 md:mt-20 mt-8  order-1'>
    <img src={pic} className="rounded-full md:w-[450px] md:h-[450px]" alt=''/>

    </div>
    </div>
 </div>

 <hr/>
    </>
   
  )
}
