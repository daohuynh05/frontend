import React from 'react'
import { Outlet } from 'react-router-dom'
import BuyerNavbar from './BuyerNavbar'
import Footer from './Footer'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111111]">
      <BuyerNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
