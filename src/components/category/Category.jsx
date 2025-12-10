import React from 'react'
import Heading from '../Heading/Heading'
import FruitsCat from '../../assets/fruits-and-veggies.png'
import SeaFoodCat from '../../assets/meat-and-seafood.png'
import DairyCat from '../../assets/dairy-and-eggs.png'
import Button from '../Button/Button'
import { Link } from 'react-router-dom'

const Category = () => {

    const renderCards = category.map(card => {
        return (

            // Card

            <div className='flex-1 basis-[300px] ' key={card.id}>

                {/* Card Image */}

                <div className='w-full min-h-[30vh] relative -mb-10'>
                    <img src={card.image} className='absolute bottom-0' />
                </div>

                {/* Card content */}

                <div className='bg-zinc-100 pt-17 p-8 rounded-xl '>
                    <h3 className='text-zinc-800 text-3xl font-bold'>{card.title}</h3>
                    <p className='text-zinc-600 mt-3 mb-9'>{card.description}</p>

                    <Link to={card.path} className='bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer'>
                        See All
                    </Link>

                </div>
            </div>
        )
    })

  return (

    <section>
        <div className='py-20 px-10 max-w-[1200px] mx-auto'>
           <Heading highlight="Shop" heading="By Category" />

           {/* Category cards */}

           <div className='flex flex-wrap gap-10 md:mt-15 mt-10'>
                {renderCards}
           </div>

        </div>
    </section>
  )
}

export default Category

const category = [
    {
        id:1,
        title:'Fruits and veggies',
        description:'Fresh , organic produce sourced daily from local farms, Explore a wide raange of fruits and crosp vegetables .',
        image: FruitsCat,
        path: '/fruits'

    },
    {
        id:2,
        title:'Meat and SeaFood' ,
        description:'High-Quality responsibility sourced meat aand seafood , choose from fresh cuts, marinated options , and more ',
        image: SeaFoodCat,
        path: '/seafood'

    },
    {
        id:3,
        title:'Dairy and Eggs',
        description:'Wholesale dairy products and free-range eggs , from creamy milk and yogurt to artisanal cheeses',
        image: DairyCat,
        path: '/dairy'

    }
]