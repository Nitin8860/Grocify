import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Home from './components/Home/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Fruits from './components/Fruits/Fruits'
import Dairy from './components/Dairy/Dairy'
import Seafood from './components/Seafood/Seafood'
import AllProducts from './components/All_Products/AllProducts'
import LayOut from './components/Lay_Out/LayOut'

const App = () => {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <LayOut /> ,
      children:[
        {
          path:'/',
          element: <Home />
        },
        {
          path: '/fruits',
          element: <Fruits />
        },
        {
          path: '/dairy',
          element: <Dairy />
        },
        {
          path: '/seafood',
          element: <Seafood />
        },
        {
          path: '/allproducts',
          element: <AllProducts />
        },
      ]
    },
    
    
  ])

  return <RouterProvider router={router} />

}

export default App