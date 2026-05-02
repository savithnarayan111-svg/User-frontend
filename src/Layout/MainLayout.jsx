import React from 'react'
import FooterPage from '../Components/FooterPage'
import { Outlet } from "react-router-dom";
import ScrollToTop from '../Pages/ScrollToTop'
import NavbarPage from '../Components/Navbar';

const MainLayout = () => {
  return (
    <>
      <ScrollToTop />
      <NavbarPage/>
      <Outlet/>
      <FooterPage/>
    </>
  )
}

export default MainLayout