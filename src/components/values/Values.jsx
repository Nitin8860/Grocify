import React from 'react'
import Heading from '../Heading/Heading'
import { FaHeart, FaShieldAlt } from "react-icons/fa";
import { FaLeaf, FaSeedling, FaShield } from 'react-icons/fa6';
import Basket from '../../assets/basket-full-vegetables.png'

const Values = () => {

    const LeftValues = value.slice(0, 2).map(items =>{
        return(
            <div key={items.id} className='flex md:flex-row-reverse items-center gap-7'>

                <div>
                    <span className='bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full flex items-center justify-center text-3xl text-white'> {items.icon} </span>
                </div>

                <div className='md:text-right'>
                    <h3 className='text-zinc-800 font-bold text-3xl '>{items.title}</h3>
                    <p className='text-zinc-600 mt-2'>{items.para}</p>
                </div>

            </div>
        )
    })

     const RightValues = value.slice(2).map(items =>{
        return(
            <div key={items.id} className='flex items-center gap-7'>

                <div>
                    <span className='bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full flex items-center justify-center text-3xl text-white'> {items.icon} </span>
                </div>

                <div>
                    <h3 className='text-zinc-800 font-bold text-3xl '>{items.title}</h3>
                    <p className='text-zinc-600 mt-2'>{items.para}</p>
                </div>

            </div>
        )
    })

  return (
    <section>
        <div className='max-w-[1200px] mx-auto px-10 py-20'>
            <Heading highlight='Our' heading='Values' />

            <div className='flex md:flex-row flex-col gap-15 md:gap-3 mt-15'>

                {/* Left Values */}
                <div className='md:min-h-100 gap-15 flex flex-col  justify-between'>
                    {LeftValues}
                </div>

                <div className='md:flex w-1/2 hidden'>
                    <img src={Basket} />
                </div>

                {/* Right Values */}
                <div className='md:min-h-100 gap-15 flex flex-col justify-between'>
                    {RightValues}
                </div>

            </div>
        </div>
    </section>
  )
}

export default Values

const value = [
    {
        id:1,
        title:'Trust',
        para:'It is a long established fact that a reader will be distracted by the readable.',
        icon:<FaHeart />
    },
    {
        id:2,
        title:'Always Fresh',
        para:'It is a long established fact that a reader will be distracted by the readable.',
        icon:<FaLeaf />
    },
    {
        id:3,
        title:'Food Safety',
        para:'It is a long established fact that a reader will be distracted by the readable.',
        icon:<FaShieldAlt />
    },
    {
        id:4,
        title:'100% Organic',
        para:'It is a long established fact that a reader will be distracted by the readable.',
        icon:<FaSeedling />
    }
]