import React from 'react'
import Header from '../Components/Header/Header'
import Footer from '../Components/Footer/Footer'
import { Outlet } from 'react-router-dom'
import Banner from '../Components/Banner/Banner'

function MainLayout() {
  return (
    <div>
        
            <main>
                <Outlet/>
            </main>
        <Footer/>
    </div>
  )
}

export default MainLayout