import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Store, Heart, MessageSquare, Check } from 'lucide-react'
import { toast } from 'sonner'

export default function UserProfile() {
  const [profile, setProfile] = useState({
    name: 'Nguyễn Minh Khôi',
    email: 'minhkhoi@remarket.vn',
    phone: '0909 882 341',
    city: 'TP. Hồ Chí Minh',
    address: 'Quận 3, TP. Hồ Chí Minh',
  })

  const handleSave = (e) => {
    e.preventDefault()
    toast.success('Đã cập nhật thông tin tài khoản')
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAECEF] pb-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#111111] text-lg font-bold text-white">
            MK
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-[#111111]">
              {profile.name}
            </h1>
            <p className="text-sm text-[#6B7280]">{profile.email}</p>
          </div>
        </div>
        <Link
          to="/seller"
          className="inline-flex items-center gap-2 self-start rounded-xl bg-[#F06428] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#DC5218] transition-colors sm:self-auto"
        >
          <Store className="h-4 w-4" strokeWidth={2} />
          <span>Mở Kênh Người Bán</span>
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="space-y-3 md:col-span-4">
          <Link
            to="/favorites"
            className="flex items-center justify-between rounded-2xl border border-[#EAECEF] bg-white p-4 hover:border-[#111111] transition-colors"
          >
            <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#111111]">
              <Heart className="h-4 w-4 text-[#F06428]" strokeWidth={1.75} />
              Tin đã lưu
            </span>
            <span className="text-xs text-[#6B7280]">Xem</span>
          </Link>
          <Link
            to="/messages"
            className="flex items-center justify-between rounded-2xl border border-[#EAECEF] bg-white p-4 hover:border-[#111111] transition-colors"
          >
            <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#111111]">
              <MessageSquare className="h-4 w-4 text-[#F06428]" strokeWidth={1.75} />
              Hộp thư tin nhắn
            </span>
            <span className="text-xs text-[#6B7280]">Xem</span>
          </Link>
        </div>

        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-[#EAECEF] bg-white p-6 md:col-span-8"
        >
          <h2 className="text-base font-bold text-[#111111]">Thông tin cá nhân</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#6B7280]">Họ và tên</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6B7280]">Số điện thoại</label>
              <input
                type="tel"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#111111] tabular-nums focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6B7280]">Email</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6B7280]">Khu vực giao dịch</label>
              <input
                type="text"
                value={profile.address}
                onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#111111] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#333333] transition-colors cursor-pointer"
            >
              <Check className="h-4 w-4" />
              <span>Lưu thay đổi</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
