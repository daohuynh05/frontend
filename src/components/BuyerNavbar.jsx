import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  Search,
  Heart,
  MessageSquare,
  Store,
  User,
  Menu,
  X,
  Plus,
} from 'lucide-react'
import BrandLogo from './ui/BrandLogo'
import { remarketApi } from '../services/remarketApi'
import { disconnectSocket } from '../services/socketClient'
import { LogOut } from 'lucide-react'
import { toast } from 'sonner'

export default function BuyerNavbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [currentUser, setCurrentUser] = useState(() => remarketApi.getStoredUser())
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = async () => {
    disconnectSocket()
    await remarketApi.logout()
    setCurrentUser(null)
    toast.success('Đã đăng xuất')
    navigate('/login')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    const q = searchQuery.trim()
    navigate(q ? `/marketplace?q=${encodeURIComponent(q)}` : '/marketplace')
    setMobileOpen(false)
  }

  const isActive = (path) => location.pathname === path

  return (
    <header className="sticky top-0 z-40 border-b border-[#EAECEF] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <BrandLogo to="/" size="md" />
          <nav className="hidden items-center gap-5 text-sm font-medium lg:flex">
            <Link
              to="/marketplace"
              className={`transition-colors ${
                isActive('/marketplace') || isActive('/home')
                  ? 'font-semibold text-[#F06428]'
                  : 'text-[#6B7280] hover:text-[#111111]'
              }`}
            >
              Khám phá chợ
            </Link>
            <Link
              to="/seller"
              className="inline-flex items-center gap-1.5 text-[#6B7280] hover:text-[#111111] transition-colors"
            >
              <Store className="h-4 w-4 text-[#F06428]" strokeWidth={1.75} />
              <span>Kênh Người Bán</span>
            </Link>
          </nav>
        </div>

        {/* Desktop Search */}
        <form onSubmit={handleSearch} className="hidden max-w-md flex-1 md:block">
          <div className="relative flex items-center">
            <Search
              className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#6B7280]"
              strokeWidth={1.75}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm điện thoại, laptop, nội thất..."
              className="w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] py-2 pl-10 pr-4 text-sm text-[#111111] placeholder:text-[#6B7280] transition-colors focus:border-[#F06428] focus:bg-white focus:outline-none"
            />
          </div>
        </form>

        {/* Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <Link
            to="/favorites"
            aria-label="Tin đã lưu"
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
              isActive('/favorites')
                ? 'border-[#F06428]/30 bg-[#FFF4EE] text-[#F06428]'
                : 'border-transparent text-[#6B7280] hover:bg-[#F8F9FA] hover:text-[#111111]'
            }`}
          >
            <Heart className="h-4 w-4" strokeWidth={1.75} />
          </Link>

          <Link
            to="/messages"
            aria-label="Tin nhắn"
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
              isActive('/messages')
                ? 'border-[#F06428]/30 bg-[#FFF4EE] text-[#F06428]'
                : 'border-transparent text-[#6B7280] hover:bg-[#F8F9FA] hover:text-[#111111]'
            }`}
          >
            <MessageSquare className="h-4 w-4" strokeWidth={1.75} />
          </Link>

          <Link
            to={currentUser ? '/profile' : '/login'}
            className={`flex h-9 items-center gap-2 rounded-xl border px-3 text-sm font-medium transition-colors ${
              isActive('/profile')
                ? 'border-[#F06428]/30 bg-[#FFF4EE] text-[#F06428]'
                : 'border-[#EAECEF] bg-white text-[#111111] hover:bg-[#F8F9FA]'
            }`}
          >
            <User className="h-4 w-4 text-[#6B7280]" strokeWidth={1.75} />
            <span className="max-w-28 truncate">
              {currentUser?.displayName || currentUser?.username || 'Đăng nhập'}
            </span>
          </Link>

          {currentUser && (
            <button
              type="button"
              onClick={handleLogout}
              title="Đăng xuất"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-transparent text-[#6B7280] hover:bg-[#F8F9FA] hover:text-[#DC2626] transition-colors cursor-pointer"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.75} />
            </button>
          )}

          <Link
            to="/seller/products/new"
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#F06428] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#DC5218]"
          >
            <Plus className="h-4 w-4" strokeWidth={2.25} />
            <span>Đăng tin</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="rounded-xl border border-[#EAECEF] p-2 text-[#111111] md:hidden"
          aria-label="Mở menu điều hướng"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[#EAECEF] bg-white px-4 py-4 md:hidden">
          <form onSubmit={handleSearch} className="mb-3">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#6B7280]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm sản phẩm..."
                className="w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] py-2.5 pl-10 pr-4 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
            </div>
          </form>
          <div className="flex flex-col space-y-1 text-sm font-medium">
            <Link
              to="/marketplace"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-[#111111] hover:bg-[#F8F9FA]"
            >
              Khám phá chợ
            </Link>
            <Link
              to="/favorites"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-[#111111] hover:bg-[#F8F9FA]"
            >
              Tin đã lưu
            </Link>
            <Link
              to="/messages"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-[#111111] hover:bg-[#F8F9FA]"
            >
              Tin nhắn
            </Link>
            <Link
              to="/seller"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 font-semibold text-[#F06428] hover:bg-[#FFF4EE]"
            >
              Kênh Người Bán
            </Link>
            <Link
              to={currentUser ? '/profile' : '/login'}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-[#111111] hover:bg-[#F8F9FA]"
            >
              {currentUser ? 'Tài khoản của tôi' : 'Đăng nhập / Đăng ký'}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
