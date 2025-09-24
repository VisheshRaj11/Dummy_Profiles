import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

const Layout = () => {
  return (
    <div className='text-white bg-[#0d054a]'>
        <Header/>
        <main className='min-h-screen px-12 py-24'>
            <Outlet/>
        </main>
        <Footer/>
    </div>
  )
}

export default Layout;