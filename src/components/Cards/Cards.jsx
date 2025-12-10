import React from 'react'
import ProductList from '../ProductList/ProductList'
import { FaHeart, FaPlus } from 'react-icons/fa6'
import Button from '../Button/Button'

const Cards = ({image , title , price}) => {
  return (
    <div className='bg-zinc-100 p-5 rounded-xl '>

        {/* Card Icons */}
        <div className='flex justify-between'>
            <span className='text-3xl text-zinc-300'>
                <FaHeart />
            </span> 

            <button className='bg-gradient-to-b from-orange-400 to-orange-500 taxt-xl px-4 py-3 rounded-lg'>
                <FaPlus />
            </button>
        </div>


        {/* Card Image */}
        <div className='w-full h-50 '>
            <img src={image} className='w-full h-full object-contain' />
        </div>

        {/* Card Content */}
        <div className='flex flex-col items-center'>
            <h3 className='text-2xl font-bold'>{title}</h3>
            <p className='text-lg'>${price}</p>

            <Button content='Shop Now' />
        </div>
    </div>
  )
}

export default Cards