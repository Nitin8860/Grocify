import React from 'react'
import Categotypage from '../CategoryPage/Categotypage'
import bgAllProducts from '../../assets/all-banner.jpg'

const AllProducts = () => {
  return (
    <div>
         <Categotypage title="All Products" bgImage={bgAllProducts} categories={['All']} />
    </div>
  )
}

export default AllProducts