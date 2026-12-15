import React, { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  MessageSquare,
  Star,
  Settings,
  Plus,
  ArrowLeft,
  Menu,
  X,
} from 'lucide-react'
import BrandLogo from '../ui/BrandLogo'
import { remarketApi } from '../../services/remarketApi'
import { sellerService } from '../../services/sellerService'

const NAV_ITEMS = [
  { to: '/seller', label: 'Tổng quan', icon: LayoutDashboard, end: true },
  { to: '/seller/products', label: 'Sản phẩm', icon: Package },
  { to: '/seller/orders', label: 'Đơn hàng & Yêu cầu', icon: ShoppingBag },
  { to: '/seller/messages', label: 'Tin nhắn khách', icon: MessageSquare },
  { to: '/seller/reviews', label: 'Đánh giá người mua', icon: Star },
  { to: '/seller/settings', label: 'Cài đặt gian hàng', icon: Settings },
]

export default function SellerLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const storedUser = remarketApi.getStoredUser()
  const settings = {
    shopName: storedUser?.shopProfile?.shopName || storedUser?.displayName || 'Gian hàng Remarket',
    city: storedUser?.shopProfile?.city || 'TP. Hồ Chí Minh',
  }
  const unreadMessages = sellerService
    .getConversations()
    .reduce((sum, c) => sum + (c.unreadCount || 0), 0)
  const pendingOrders = 0

  const renderNav = (onNavigate) => (
    <nav className="flex-1 space-y-1 px-3 py-4">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon
        const badgeCount =
          item.to === '/seller/messages'
            ? unreadMessages
            : item.to === '/seller/orders'
              ? pendingOrders
              : 0

        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-[#FFF4EE] font-semibold text-[#F06428]'
                  : 'text-[#6B7280] hover:bg-[#F8F9FA] hover:text-[#111111]'
              }`
            }
          >
            <span className="flex items-center gap-3">
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.85} />
              <span>{item.label}</span>
            </span>
            {badgeCount > 0 && (
              <span className="rounded-full bg-[#F06428] px-2 py-0.5 text-[11px] font-bold text-white tabular-nums">
                {badgeCount}
              </span>
            )}
          </NavLink>
        )
      })}
    </nav>
  )

  return (
    <div className="flex min-h-screen bg-[#F8F9FA] text-[#111111]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[#EAECEF] bg-white lg:flex">
        <div className="flex h-16 items-center border-b border-[#EAECEF] px-5">
          <BrandLogo to="/" size="md" suffix="Seller" />
        </div>

        {renderNav(undefined)}

        <div className="border-t border-[#EAECEF] p-4">
          <div className="rounded-xl bg-[#F8F9FA] p-3">
            <p className="truncate text-xs font-bold text-[#111111]">
              {settings.shopName}
            </p>
            <p className="mt-0.5 truncate text-[11px] text-[#6B7280]">
              {settings.city}
            </p>
          </div>
          <Link
            to="/marketplace"
            className="mt-3 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#6B7280] hover:bg-[#F8F9FA] hover:text-[#111111] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
            <span>Về trang Người mua</span>
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative flex w-68 max-w-[82vw] flex-col bg-white">
            <div className="flex h-16 items-center justify-between border-b border-[#EAECEF] px-5">
              <BrandLogo to="/" size="md" suffix="Seller" />
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#F8F9FA]"
                aria-label="Đóng menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {renderNav(() => setSidebarOpen(false))}
            <div className="border-t border-[#EAECEF] p-4">
              <Link
                to="/marketplace"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#6B7280] hover:bg-[#F8F9FA] hover:text-[#111111]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Về trang Người mua</span>
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#EAECEF] bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#EAECEF] p-2 text-[#111111] lg:hidden"
              aria-label="Mở thanh điều hướng"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="hidden sm:block">
              <p className="text-xs text-[#6B7280]">Kênh Người Bán</p>
              <p className="text-sm font-bold text-[#111111]">{settings.shopName}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/marketplace"
              className="hidden rounded-xl border border-[#EAECEF] bg-white px-3.5 py-2 text-xs font-semibold text-[#111111] hover:bg-[#F8F9FA] transition-colors sm:inline-flex"
            >
              Xem chợ công khai
            </Link>
            <Link
              to="/seller/products/new"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F06428] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#DC5218]"
            >
              <Plus className="h-4 w-4" strokeWidth={2.25} />
              <span>Đăng sản phẩm</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
