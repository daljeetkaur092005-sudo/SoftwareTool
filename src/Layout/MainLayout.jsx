import React from 'react'
import Navbar from '../components/ui/Navbar'
import { Outlet } from 'react-router'
import Footer from '../components/ui/Footer'

const MainLayout = () => {
  return (
    <div>
        <Navbar/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default MainLayout