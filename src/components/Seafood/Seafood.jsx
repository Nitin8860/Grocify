import React from 'react'
import Banner from '../Banner/Banner'
import Categotypage from '../CategoryPage/Categotypage'
import bgSeafood from '../../assets/seafood-banner.jpg'

const Seafood = () => {
  return (
    <div>
        <Categotypage title="Seafood & Meat" bgImage={bgSeafood} categories={['Seafood']} />
    </div>
  )
}

export default Seafood