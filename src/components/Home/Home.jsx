import React from 'react'
import Navbar from '../Navbar/Navbar'
import Hero from '../Hero/Hero'
import Category from '../category/Category'
import Values from '../values/Values'
import Products from '../Products/Products'
import Discount from '../Discount/Discount'
import Process from '../Process/Process'
import Testimonials from '../Testimonials/Testimonials'
import Foooter from '../Footer/Foooter'

const Home = () => {
  return (
    <div>
        <Hero />
        <Category />
        <Values />
        <Products />
        <Discount />
        <Process />
        <Testimonials />
    </div>
  )
}

export default Home