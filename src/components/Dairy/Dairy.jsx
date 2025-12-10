import React from 'react'
import Categotypage from '../CategoryPage/Categotypage'
import bgDairy from '../../assets/dairy-banner.jpg'

const Dairy = () => {
  return (
    <div>
        <Categotypage title="Dairy & Eggs" bgImage={bgDairy} categories={['Dairy']} />
    </div>
  )
}

export default Dairy