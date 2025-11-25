import React, { useState } from 'react'
import pic from "../../public/Myphoto.jpeg"
import { IoIosMenu } from 'react-icons/io'
import { IoClose } from 'react-icons/io5'
import { Link } from 'react-scroll'

export default function NavBar() {
    const [menu, setMenu] = useState(false)
    const navItems = [
        {
            id: 1,
            text: "Home"
        },
        {
            id: 2,
            text: "About"
        },
        {
            id: 3,
            text: "Portfolio"
        },
        {
            id: 4,
            text: "Experience"
        },
        {
            id: 5,
            text: "Contact"
        }
    ]
    return (
        <>
            <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 shadow-md h-16 fixed top-0 left-0 right-0">
                <div className='justify-between item-center flex h-16'>
                    <div className='flex space-x-2'>
                        <img src={pic} className="h-12 w-12 rounded-full" alt='' />
                        <h1 className='font-semibold text-xl curser-ponter'>Dhamini<span className='text-green-500 text-2xl space-x-2'>J</span>
                            <p className='text-sm'>Frontend Developer</p></h1>

                    </div>
                    <div>
                        <ul className='hidden md:flex space-x-2'>
                            {
                                navItems.map(({ id, text }) => (
                                    <li className="hover:scale-105 duration-200 cursor-pointer" key={id}>
                                         <Link
                                                        to={text}
                                                        smooth={true}
                                                        duration={500}
                                                        offset={-70}
                                                        activeClass="active"
                                                      >
                                                        {text}
                                                      </Link></li>
                                ))}
                        </ul>
                        <div className='md:hidden' onClick={(() => setMenu(!menu))}>{menu ? <IoIosMenu size={24} /> : <IoClose size={24} />}
                        </div>

                    </div>
                </div>
                {menu && (
                    <div >
                        <ul className='md:hodden flex flex-col item-center h-screen space-y-3 text-xl'>
                            {
                                navItems.map(({ id, text }) => (
                                    <li className="hover:scale-105 duration-200 cursor-pointer font-semibold" key={id}>     <Link
                                                        to={text}
                                                        smooth={true}
                                                        duration={500}
                                                        offset={-70}
                                                        activeClass="active"
                                                      >
                                                        {text}
                                                      </Link></li>
                                ))}

                        </ul>
                    </div>
                )}
            </div>
        </>
    )
}
