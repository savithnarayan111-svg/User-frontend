import React from 'react'
import FooterPage from '../Components/FooterPage'
import { Outlet } from "react-router-dom";
import NavbarPage from '../Components/Navbar'

const MainLayout = () => {
  return (
    <>
    <NavbarPage/>
    <Outlet/>
    <FooterPage/>
    </>
  )
}

export default MainLayout