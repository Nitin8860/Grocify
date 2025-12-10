import React, { useEffect, useState } from 'react'
import { FaHeart } from "react-icons/fa6";
import { HiShoppingBag } from "react-icons/hi2";
import { FaSearch } from "react-icons/fa";
import { IoMenu } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import { Link } from 'react-router-dom';


const Navbar = () => {

    const [showMenu, setShowMenu] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    const ToggleMenu =  ()=>{
        setShowMenu(!showMenu)
    }

    useEffect(() => {
      
        const handleScroll = ()=>{
            setIsScrolled(window.scrollY > 10)
        }

        window.addEventListener('scroll' , handleScroll);
        return ()=> window.removeEventListener('scroll',handleScroll)
    
    }, [])
    


    

  return (
    <header className={`bg-white z-50 fixed top-0 right-0 left-0 ${isScrolled ? 'drop-shadow-[0_4px_25px_rgba(0,0,0,.4)]' : ""}`}>
        <nav className='max-w-[1200px] px-10 mx-auto md:h-[14vh] h-[12vh] flex justify-between items-center'> 

            {/* Logo */}
            <Link href="/" className='text-3xl font-bold'>Gr<span className='text-orange-500'>O</span>cify</Link>

            {/* Desktop Menu */}
            <ul className='md:flex items-center gap-x-15 hidden'>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Home</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About Us</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Contact Us</a>
                </li>
               
            </ul>

            {/* Nav Action */}

            <div className='flex items-center gap-x-5'>

                {/* input field */}
                <div className='md:flex items-center p-1 border-2 hidden border-orange-500 rounded-full'>
                    <input className='flex-1 h-[5vh] px-3 focus:outline-none ' type="text" name='text' id='text' placeholder='Search....' autoComplete='off'/>
                    <button className='bg-gradient-to-b from-red-600 to-orange-500  text-white w-10 h-10 flex justify-center items-center rounded-full text-xl'>
                        <FaSearch />
                    </button>
                </div>
                

                <a href="#" className='text-zinc-800 text-2xl'> <FaHeart /> </a>
                <a href="#" className='text-zinc-800 text-2xl'> <HiShoppingBag /> </a>

                {/* Hamburger */}

                 <a href="#" onClick={ToggleMenu} className='text-zinc-800 text-2xl md:hidden'> {showMenu ? <IoClose /> : <IoMenu /> } </a>

                
            </div> 

            {/* Mobile Menu */}

            <ul className={`shadow-xl flex flex-col gap-y-12 bg-orange-500/20 backdrop-blur-xl rounded-xl p-10 items-center gap-x-15 md:hidden absolute top-30 -left-full transform -translate-x-1/2 transition-all duration-500 ${showMenu ? 'left-1/2' : ""}`}>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Home</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About Us</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Contact Us</a>
                </li>

                 <li className='flex items-center p-1 border-2 md:hidden border-orange-500 rounded-full'>
                    <input className='flex-1 h-[5vh] px-3 focus:outline-none ' type="text" name='text' id='text' placeholder='Search....' autoComplete='off'/>
                    <button className='bg-gradient-to-b from-red-600 to-orange-500  text-white w-10 h-10 flex justify-center items-center rounded-full text-xl'>
                        <FaSearch />
                    </button>
                </li>
               
            </ul>

        </nav>
    </header>
  )
}



export default Navbar