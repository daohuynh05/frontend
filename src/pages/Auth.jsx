import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import BrandLogo from '../components/ui/BrandLogo'
import heroImage from '../assets/hero-remarket.jpg'
import { remarketApi } from '../services/remarketApi'

export default function Auth() {
  const location = useLocation()
  const navigate = useNavigate()
  const isRegisterRoute = location.pathname === '/register'
  const [mode, setMode] = useState(isRegisterRoute ? 'register' : 'login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    const redirectTo = location.state?.from
    try {
      if (mode === 'login') {
        const res = await remarketApi.login({
          email: form.email,
          password: form.password,
        })
        toast.success(`Chào mừng ${res.user?.displayName || 'bạn'} quay trở lại!`)
        navigate(redirectTo || (res.user?.role === 'seller' ? '/seller' : '/marketplace'))
      } else {
        await remarketApi.register({
          username: form.name.trim().toLowerCase().replace(/\s+/g, '_'),
          displayName: form.name.trim(),
          email: form.email,
          password: form.password,
        })
        toast.success('Tạo tài khoản thành công! Vui lòng đăng nhập.')
        setMode('login')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Không thể kết nối máy chủ hoặc sai thông tin đăng nhập.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-1 bg-white lg:grid-cols-12">
      {/* Left Form */}
      <div className="flex flex-col justify-between px-6 py-8 sm:px-12 lg:col-span-6 lg:px-16">
        <div className="flex items-center justify-between">
          <BrandLogo size="lg" />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] hover:text-[#111111] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Trang chủ</span>
          </Link>
        </div>

        <div className="mx-auto my-10 w-full max-w-sm">
          <h1 className="text-2xl font-extrabold tracking-tight text-[#111111] sm:text-3xl">
            {mode === 'login' ? 'Chào mừng trở lại' : 'Tạo tài khoản Remarket'}
          </h1>
          <p className="mt-2 text-sm text-[#6B7280]">
            {mode === 'login'
              ? 'Đăng nhập để quản lý tin đăng, tin đã lưu và tin nhắn của bạn.'
              : 'Bắt đầu mua bán đồ cũ gọn gàng và mở Kênh Người Bán miễn phí.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-semibold text-[#111111]">Họ và tên</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Nguyễn Văn A"
                  className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#111111]">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="ban@example.com"
                className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111111]">Mật khẩu</label>
              <input
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 w-full rounded-xl bg-[#F06428] py-3 text-sm font-bold text-white transition-colors hover:bg-[#DC5218] disabled:opacity-60 cursor-pointer"
            >
              {submitting
                ? 'Đang xử lý...'
                : mode === 'login'
                  ? 'Đăng nhập'
                  : 'Đăng ký tài khoản'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#6B7280]">
            {mode === 'login' ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'}{' '}
            <button
              type="button"
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="font-semibold text-[#F06428] hover:underline cursor-pointer"
            >
              {mode === 'login' ? 'Đăng ký ngay' : 'Đăng nhập'}
            </button>
          </p>
        </div>

        <p className="text-xs text-[#6B7280]">© {new Date().getFullYear()} Remarket</p>
      </div>

      {/* Right Editorial Visual */}
      <div className="hidden p-4 lg:col-span-6 lg:block">
        <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-[#F8F9FA]">
          <img
            src={heroImage}
            alt="Remarket"
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-black/45 p-5 text-white backdrop-blur-md">
            <p className="text-sm font-semibold">
              Trao đổi đồ cũ minh bạch, ít rác thải hơn và tiết kiệm hơn mỗi ngày.
            </p>
            <p className="mt-1 text-xs text-white/75">
              Hơn 100.000 người mua và người bán đang hoạt động trên Remarket.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
