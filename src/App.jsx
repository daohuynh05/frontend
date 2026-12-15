import React from 'react'
import { Routes, Route, Navigate, Link } from 'react-router-dom'
import Layout from './components/Layout'
import LandingPage from './pages/LandingPage'
import MarketplacePage from './pages/MarketplacePage'
import ProductPage from './pages/ProductPage'
import FavouritesPage from './pages/FavouritesPage'
import ChatPage from './pages/ChatPage'
import UserProfile from './components/UserProfile'
import Auth from './pages/Auth'

import SellerLayout from './components/seller/SellerLayout'
import SellerRouteGuard from './components/auth/SellerRouteGuard'
import SellerDashboard from './pages/seller/SellerDashboard'
import SellerProducts from './pages/seller/SellerProducts'
import SellerProductForm from './pages/seller/SellerProductForm'
import SellerOrders from './pages/seller/SellerOrders'
import SellerMessages from './pages/seller/SellerMessages'
import SellerReviews from './pages/seller/SellerReviews'
import SellerSettings from './pages/seller/SellerSettings'

function App() {
  return (
    <Routes>
      {/* Minimalist Landing Page */}
      <Route path="/" element={<LandingPage />} />

      {/* Buyer / Marketplace Layout */}
      <Route element={<Layout />}>
        <Route path="/marketplace" element={<MarketplacePage />} />
        <Route path="/home" element={<MarketplacePage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/favorites" element={<FavouritesPage />} />
        <Route path="/messages" element={<ChatPage />} />
        <Route path="/profile" element={<UserProfile />} />
      </Route>

      {/* Seller Center Layout (6 Modules + RBAC Guard) */}
      <Route
        path="/seller"
        element={
          <SellerRouteGuard>
            <SellerLayout />
          </SellerRouteGuard>
        }
      >
        <Route index element={<SellerDashboard />} />
        <Route path="products" element={<SellerProducts />} />
        <Route path="products/new" element={<SellerProductForm />} />
        <Route path="products/:id/edit" element={<SellerProductForm />} />
        <Route path="orders" element={<SellerOrders />} />
        <Route path="messages" element={<SellerMessages />} />
        <Route path="reviews" element={<SellerReviews />} />
        <Route path="settings" element={<SellerSettings />} />
      </Route>

      {/* Legacy route redirects */}
      <Route path="/PostNews" element={<Navigate to="/seller/products/new" replace />} />
      <Route path="/ManagePost" element={<Navigate to="/seller/products" replace />} />
      <Route path="/myposts" element={<Navigate to="/seller/products" replace />} />

      {/* Auth */}
      <Route path="/login" element={<Auth />} />
      <Route path="/register" element={<Auth />} />

      {/* 404 */}
      <Route
        path="*"
        element={
          <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F06428]">404</p>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#111111]">
              Không tìm thấy trang này
            </h1>
            <p className="mt-2 text-sm text-[#6B7280]">
              Đường dẫn bạn truy cập không tồn tại hoặc đã được di chuyển.
            </p>
            <Link
              to="/"
              className="mt-6 rounded-xl bg-[#F06428] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#DC5218] transition-colors"
            >
              Về trang chủ
            </Link>
          </div>
        }
      />
    </Routes>
  )
}

export default App
