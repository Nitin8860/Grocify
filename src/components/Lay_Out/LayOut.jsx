import React from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Foooter from '../Footer/Foooter'

const LayOut = () => {
  return (
    <div>
        <Navbar />
        <Outlet />
        <Foooter />
    </div>
  )
}

export default LayOut