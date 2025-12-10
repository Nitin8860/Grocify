import React from 'react'
import Categotypage from '../CategoryPage/Categotypage'
import BgFruits from '../../assets/Fruits-Banner.jpg'

const Fruits = () => {
  return (
    <div>
        <Categotypage title="Fruits & veggies" bgImage={BgFruits} categories={['Fruits']} />
    </div>
  )
}

export default Fruits