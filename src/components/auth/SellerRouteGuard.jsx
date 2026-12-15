import React, { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { Store, ShieldCheck, ArrowRight } from 'lucide-react'
import { toast } from 'sonner'
import { remarketApi } from '../../services/remarketApi'

export default function SellerRouteGuard({ children }) {
  const location = useLocation()
  const [user, setUser] = useState(() => remarketApi.getStoredUser())
  const [activating, setActivating] = useState(false)
  const token = localStorage.getItem('remarket_access_token')

  // Chặn hoàn toàn khách chưa đăng nhập truy cập Kênh Người Bán / Đăng sản phẩm
  if (!user || !token) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  // Nếu là tài khoản Buyer (client) -> yêu cầu kích hoạt Kênh Người Bán qua API
  if (user.role === 'client') {
    const handleActivate = async () => {
      setActivating(true)
      try {
        const res = await remarketApi.activateSeller({
          shopName: user.displayName || user.username,
        })
        setUser(res.user)
        toast.success('Đã kích hoạt Kênh Người Bán thành công!')
      } catch (error) {
        toast.error(
          error?.response?.data?.message ||
            'Không thể kích hoạt Kênh Người Bán. Vui lòng thử lại.'
        )
      } finally {
        setActivating(false)
      }
    }

    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F9FA] px-4">
        <div className="w-full max-w-md rounded-2xl border border-[#EAECEF] bg-white p-8 text-center card-elevated">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF4EE] text-[#F06428]">
            <Store className="h-6 w-6" strokeWidth={1.75} />
          </span>
          <h1 className="mt-5 text-xl font-extrabold tracking-tight text-[#111111]">
            Kích hoạt Kênh Người Bán
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
            Tài khoản <strong className="text-[#111111]">{user.email}</strong> hiện đang ở quyền Người mua (<code className="text-xs">client</code>). Kích hoạt miễn phí để đăng bán sản phẩm và quản lý gian hàng.
          </p>

          <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#F8F9FA] px-4 py-3 text-xs text-[#6B7280]">
            <ShieldCheck className="h-4 w-4 text-[#15803D]" />
            <span>Phân quyền Seller được xác thực trực tiếp qua máy chủ</span>
          </div>

          <button
            type="button"
            disabled={activating}
            onClick={handleActivate}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F06428] py-3 text-sm font-bold text-white hover:bg-[#DC5218] disabled:opacity-60 transition-colors cursor-pointer"
          >
            <span>{activating ? 'Đang kích hoạt...' : 'Mở gian hàng miễn phí'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <Link
            to="/marketplace"
            className="mt-3 block text-xs font-semibold text-[#6B7280] hover:text-[#111111]"
          >
            Quay lại Chợ sản phẩm
          </Link>
        </div>
      </div>
    )
  }

  return children
}
