import React, { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { toast } from 'sonner'
import { remarketApi } from '../../services/remarketApi'
import { PROVINCES } from '../../data/marketplaceData'

export default function SellerSettings() {
  const [settings, setSettings] = useState({
    shopName: '',
    tagline: '',
    phone: '',
    email: '',
    city: 'TP. Hồ Chí Minh',
    address: '',
    responseHours: '08:30 – 21:30',
    meetupEnabled: true,
    codEnabled: true,
    returnPolicy: '',
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    remarketApi
      .getSellerProfile()
      .then((data) => setSettings((prev) => ({ ...prev, ...data })))
      .catch((err) => toast.error(err.response?.data?.message || 'Không thể tải cài đặt gian hàng.'))
  }, [])

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const updated = await remarketApi.updateSellerProfile(settings)
      setSettings((prev) => ({ ...prev, ...updated }))
      toast.success('Đã lưu cài đặt gian hàng lên cơ sở dữ liệu')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Không thể lưu cài đặt.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#111111]">
          Cài đặt gian hàng
        </h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Cập nhật hồ sơ cửa hàng, địa chỉ hẹn gặp trực tiếp và chính sách giao dịch của bạn.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <section className="rounded-2xl border border-[#EAECEF] bg-white p-6 space-y-4">
          <h2 className="text-sm font-bold text-[#111111]">Thông tin hiển thị gian hàng</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#111111]">
                Tên gian hàng
              </label>
              <input
                type="text"
                required
                value={settings.shopName}
                onChange={(e) => setSettings({ ...settings, shopName: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#111111]">
                Giới thiệu ngắn
              </label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111111]">
                Số điện thoại liên hệ
              </label>
              <input
                type="tel"
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#111111] tabular-nums focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111111]">
                Khung giờ phản hồi
              </label>
              <input
                type="text"
                value={settings.responseHours}
                onChange={(e) => setSettings({ ...settings, responseHours: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111111]">
                Tỉnh / Thành phố
              </label>
              <select
                value={settings.city}
                onChange={(e) => setSettings({ ...settings, city: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
              >
                {PROVINCES.filter((p) => p !== 'Toàn quốc').map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111111]">
                Địa chỉ giao dịch
              </label>
              <input
                type="text"
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#EAECEF] bg-white p-6 space-y-4">
          <h2 className="text-sm font-bold text-[#111111]">Hình thức giao nhận &amp; Cam kết</h2>

          <div className="space-y-3">
            <label className="flex items-center justify-between rounded-xl border border-[#EAECEF] p-4 cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-[#111111]">Hỗ trợ gặp trực tiếp kiểm tra</p>
                <p className="text-xs text-[#6B7280]">
                  Cho phép người mua hẹn xem hàng tại địa chỉ gian hàng.
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.meetupEnabled}
                onChange={(e) => setSettings({ ...settings, meetupEnabled: e.target.checked })}
                className="h-4 w-4 accent-[#F06428]"
              />
            </label>

            <label className="flex items-center justify-between rounded-xl border border-[#EAECEF] p-4 cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-[#111111]">Hỗ trợ giao hàng COD</p>
                <p className="text-xs text-[#6B7280]">
                  Người mua nhận hàng, kiểm tra và thanh toán khi giao.
                </p>
              </div>
              <input
                type="checkbox"
                checked={settings.codEnabled}
                onChange={(e) => setSettings({ ...settings, codEnabled: e.target.checked })}
                className="h-4 w-4 accent-[#F06428]"
              />
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#111111]">
              Chính sách bao test / Đổi trả
            </label>
            <textarea
              rows={3}
              value={settings.returnPolicy}
              onChange={(e) => setSettings({ ...settings, returnPolicy: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
            />
          </div>
        </section>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#F06428] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#DC5218] disabled:opacity-60 transition-colors cursor-pointer"
          >
            <Check className="h-4 w-4" strokeWidth={2.25} />
            <span>{saving ? 'Đang lưu...' : 'Lưu cài đặt gian hàng'}</span>
          </button>
        </div>
      </form>
    </div>
  )
}
