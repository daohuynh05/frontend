import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Upload, Check } from 'lucide-react'
import { toast } from 'sonner'
import { remarketApi } from '../../services/remarketApi'
import { CATEGORIES, PROVINCES } from '../../data/marketplaceData'

const PRESET_IMAGES = [
  '/iphone.png',
  '/laptop.jpg',
  '/mayanh.png',
  '/gheni.jpg',
  '/ipad.png',
  '/loa.png',
  '/tainghe.png',
  '/donghong.png',
]

export default function SellerProductForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id)
  const [submitting, setSubmitting] = useState(false)

  const [form, setForm] = useState({
    title: '',
    categoryId: CATEGORIES[0].id,
    category: CATEGORIES[0].name,
    price: '',
    condition: 'Như mới 98%',
    location: 'TP. Hồ Chí Minh',
    image: PRESET_IMAGES[0],
    description: '',
  })

  useEffect(() => {
    if (!id) return
    remarketApi.getListingDetails(id).then(({ data }) => {
      if (data) {
        setForm({
          title: data.title || '',
          categoryId: data.categoryId || CATEGORIES[0].id,
          category: data.category || CATEGORIES[0].name,
          price: data.price ? String(data.price) : '',
          condition: data.condition || 'Như mới 98%',
          location: data.location || 'TP. Hồ Chí Minh',
          image: data.image || PRESET_IMAGES[0],
          description: data.description || '',
        })
      }
    })
  }, [id])

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, image: reader.result }))
      }
    }
    reader.readAsDataURL(file)
  }

  const handleCategoryChange = (catId) => {
    const found = CATEGORIES.find((c) => c.id === catId) || CATEGORIES[0]
    setForm((prev) => ({ ...prev, categoryId: found.id, category: found.name }))
  }

  const handleSubmit = (status) => async (e) => {
    e.preventDefault()
    if (!form.title.trim() || form.title.trim().length < 5) {
      toast.error('Tiêu đề sản phẩm cần ít nhất 5 ký tự.')
      return
    }
    if (!form.price) {
      toast.error('Vui lòng nhập giá bán.')
      return
    }

    setSubmitting(true)
    try {
      if (isEditing) {
        await remarketApi.updateSellerProduct(id, { ...form, status })
        toast.success('Đã cập nhật tin đăng lên cơ sở dữ liệu!')
      } else {
        await remarketApi.createSellerProduct({ ...form, status })
        toast.success(
          status === 'draft'
            ? 'Đã lưu vào tin nháp trên hệ thống!'
            : 'Đã đăng sản phẩm thành công lên sàn!'
        )
      }
      navigate('/seller/products')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Không thể lưu tin đăng. Kiểm tra lại thông tin.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <button
          type="button"
          onClick={() => navigate('/seller/products')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] hover:text-[#111111] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Quay lại danh sách sản phẩm</span>
        </button>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#111111]">
          {isEditing ? 'Chỉnh sửa tin đăng' : 'Đăng bán sản phẩm mới'}
        </h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Tin đăng sẽ được lưu trực tiếp vào cơ sở dữ liệu và hiển thị ngay trên Chợ sản phẩm.
        </p>
      </div>

      <form onSubmit={handleSubmit('active')} className="space-y-6">
        <div className="rounded-2xl border border-[#EAECEF] bg-white p-6">
          <h2 className="text-sm font-bold text-[#111111]">Hình ảnh sản phẩm</h2>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-12">
            <div className="overflow-hidden rounded-2xl border border-[#EAECEF] bg-[#F8F9FA] sm:col-span-5">
              <img
                src={form.image}
                alt="Xem trước sản phẩm"
                className="aspect-[4/3] w-full object-contain p-4"
              />
            </div>
            <div className="space-y-4 sm:col-span-7">
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#D5D9E0] bg-[#F8F9FA] px-4 py-5 text-center hover:border-[#F06428] transition-colors">
                <Upload className="h-5 w-5 text-[#6B7280]" strokeWidth={1.75} />
                <span className="mt-2 text-xs font-semibold text-[#111111]">
                  Tải ảnh từ thiết bị
                </span>
                <span className="mt-0.5 text-[11px] text-[#6B7280]">
                  PNG, JPG tối đa 5MB
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              <div>
                <p className="text-xs font-medium text-[#6B7280]">Hoặc chọn nhanh ảnh mẫu:</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PRESET_IMAGES.map((img) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, image: img }))}
                      className={`h-11 w-11 overflow-hidden rounded-lg border bg-[#F8F9FA] p-1 cursor-pointer ${
                        form.image === img
                          ? 'border-[#F06428] ring-2 ring-[#F06428]/20'
                          : 'border-[#EAECEF]'
                      }`}
                    >
                      <img src={img} alt="" className="h-full w-full object-contain" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#EAECEF] bg-white p-6 space-y-4">
          <h2 className="text-sm font-bold text-[#111111]">Thông tin cơ bản</h2>

          <div>
            <label className="block text-xs font-semibold text-[#111111]">
              Tiêu đề tin đăng *
            </label>
            <input
              type="text"
              required
              minLength={5}
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Ví dụ: iPhone 14 Pro 256GB Quốc tế — Pin 92%"
              className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#111111]">Danh mục</label>
              <select
                value={form.categoryId}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111111]">
                Giá bán (VNĐ) *
              </label>
              <input
                type="number"
                required
                min={0}
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="15000000"
                className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-4 py-2.5 text-sm font-semibold text-[#111111] tabular-nums focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111111]">Tình trạng</label>
              <select
                value={form.condition}
                onChange={(e) => setForm({ ...form, condition: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
              >
                <option value="Mới 100%">Mới 100%</option>
                <option value="Như mới 99%">Như mới 99%</option>
                <option value="Như mới 98%">Như mới 98%</option>
                <option value="Tốt 95%">Tốt 95%</option>
                <option value="Đã qua sử dụng">Đã qua sử dụng</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111111]">
                Khu vực giao dịch
              </label>
              <select
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
              >
                {PROVINCES.filter((p) => p !== 'Toàn quốc').map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#111111]">
              Mô tả chi tiết
            </label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Mô tả thời gian đã sử dụng, phụ kiện đi kèm, điểm trầy xước (nếu có) và hình thức giao nhận..."
              className="mt-1.5 w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            disabled={submitting}
            onClick={handleSubmit('draft')}
            className="rounded-xl border border-[#EAECEF] bg-white px-5 py-2.5 text-sm font-semibold text-[#111111] hover:bg-[#F8F9FA] disabled:opacity-60 transition-colors cursor-pointer"
          >
            Lưu tin nháp
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-[#F06428] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#DC5218] disabled:opacity-60 transition-colors cursor-pointer"
          >
            <Check className="h-4 w-4" strokeWidth={2.25} />
            <span>{submitting ? 'Đang lưu...' : isEditing ? 'Lưu thay đổi' : 'Đăng bán ngay'}</span>
          </button>
        </div>
      </form>
    </div>
  )
}
