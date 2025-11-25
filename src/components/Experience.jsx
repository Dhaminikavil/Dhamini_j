import React from 'react'
import html from "../../public/html.png"
import css from "../../public/css.jpg"
import js from "../../public/js.png"
import react from "../../public/react.png"
import tailwind from "../../public/tailwind.png"
import mongodb from "../../public/mongodb.jpg"
import git from "../../public/github.png"


export default function Experience() {
  const cardItem=[
    {
      id:1,
      logo:html,
      name:"HTML"
    },
       {
      id:2,
      logo:css,
      name:"css"
    },
       {
      id:3,
      logo:tailwind,
      name:"Tailwind css"
    },
       {
      id:4,
      logo:js,
      name:"Javascript"
    },
       {
      id:5,
      logo:react,
      name:"React js"
    },
       {
      id:5,
      logo:git,
      name:"GitHub"
    },
       {
      id:6,
      logo:mongodb,
      name:"MongoDb"
    },
  ]
  return (
        <div  name="Experience" className="max-w-screen-2xl container mx-auto px-4  md:px-20 mt-10 ">
            <div>
                <h1 className='text-3xl font-bold mb-5'>Experience</h1>
                <p className='underline font-semibold'>I've 1 year of experience in below technologies</p>
                <div className='grid grid-cols-2 md:grid-cols-5 gap-7 my-3 mt-6'>
                  {cardItem.map(({id,logo,name})=>(
                    <div className="flex flex-col justify-center item-center  border-[2px] rounded-full md:w-[200px] md:h-[200px] p-1 cursor-pointet hovetr:scale-100 duration-300" key={id}>
                    <img src={logo}
                    className='w-[180px] rounded-full'
                    alt=""/>
                       <div>
                       <div className='item-center justify-center ml-16'>{name}</div>
                    </div>
                    </div>
                 
                  ))}
                </div>
                <div>
                    
                </div>
            </div>
        </div>
  )
}
