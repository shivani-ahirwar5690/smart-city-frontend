import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../router/Navbar'

const HomeLayout = () => {
  return (
    <div>
     
      <Outlet/>
    </div>
  )
}

export default HomeLayout
