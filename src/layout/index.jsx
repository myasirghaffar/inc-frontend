import React, { useEffect } from 'react'
import Header from './header'
import Footer from './footer'
import { Outlet } from 'react-router-dom'
import TopBanner from './topbar'

const Layout = () => {
    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth", // Adds a smooth scrolling effect
        });
    }, [])
    return (
        <div>
            <TopBanner />
            <Header />
            <Outlet />
            <Footer />
        </div>
    )
}

export default Layout
