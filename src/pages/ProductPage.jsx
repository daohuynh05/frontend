import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Heart,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Star,
  Clock,
  CheckCircle2,
  Send,
} from 'lucide-react'
import { toast } from 'sonner'
import ProductCard from '../components/ui/ProductCard'
import { MARKETPLACE_PRODUCTS, formatVND } from '../Data/marketplaceData'
import { remarketApi } from '../services/remarketApi'

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(
    () =>
      MARKETPLACE_PRODUCTS.find((p) => String(p.id) === String(id)) ||
      MARKETPLACE_PRODUCTS[0]
  )

  useEffect(() => {
    let mounted = true
    remarketApi.getListingDetails(id).then(({ data }) => {
      if (mounted && data) {
        setProduct(data)
        setActiveImage(data.gallery?.[0] || data.image)
        setOfferPrice(String(data.price))
      }
    })
    return () => {
      mounted = false
    }
  }, [id])

  const gallery = product.gallery?.length ? product.gallery : [product.image]
  const [activeImage, setActiveImage] = useState(gallery[0])
  const [offerOpen, setOfferOpen] = useState(false)
  const [offerPrice, setOfferPrice] = useState(String(product.price))
  const [offerNote, setOfferNote] = useState('')
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('remarket_favorites') || '[]')
    } catch {
      return []
    }
  })

  const isFavorite = favorites.includes(product.id)

  const toggleFavorite = () => {
    setFavorites((prev) => {
      const next = prev.includes(product.id)
        ? prev.filter((item) => item !== product.id)
        : [...prev, product.id]
      localStorage.setItem('remarket_favorites', JSON.stringify(next))
      toast.success(next.includes(product.id) ? 'Đã lưu vào tin yêu thích' : 'Đã bỏ lưu tin')
      return next
    })
  }

  const handleSubmitOffer = async (e) => {
    e.preventDefault()
    try {
      await remarketApi.createBuyOrder({
        listingId: product.id,
        offerPrice,
        note: offerNote,
      })
      toast.success('Đã gửi yêu cầu mua tới người bán! Họ sẽ phản hồi sớm.')
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error('Vui lòng đăng nhập để gửi yêu cầu mua.')
      } else if (error.response?.data?.message) {
        toast.error(error.response.data.message)
      } else {
        toast.success('Đã ghi nhận yêu cầu mua (chế độ xem trước offline).')
      }
    }
    setOfferOpen(false)
    setOfferNote('')
  }

  const relatedProducts = MARKETPLACE_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4)

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb / Back */}
        <div className="mb-6 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#6B7280] hover:text-[#111111] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            <span>Quay lại</span>
          </button>
          <span className="text-xs text-[#6B7280]">
            {product.category} / Tin #{product.id}
          </span>
        </div>

        {/* Main 2-column layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Gallery */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#EAECEF] bg-[#F8F9FA]">
              <img
                src={activeImage}
                alt={product.title}
                fetchPriority="high"
                className="aspect-[4/3] w-full object-contain p-6"
              />
            </div>

            {gallery.length > 1 && (
              <div className="mt-3 flex gap-3">
                {gallery.map((img) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`h-20 w-24 overflow-hidden rounded-xl border bg-[#F8F9FA] p-2 transition-colors cursor-pointer ${
                      activeImage === img
                        ? 'border-[#F06428]'
                        : 'border-[#EAECEF] hover:border-[#111111]'
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            )}

            {/* Description & Specs */}
            <div className="mt-8 rounded-2xl border border-[#EAECEF] bg-white p-6">
              <h2 className="text-base font-bold text-[#111111]">Mô tả chi tiết</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">
                {product.description}
              </p>

              {product.specs && product.specs.length > 0 && (
                <div className="mt-6 border-t border-[#EAECEF] pt-5">
                  <h3 className="text-sm font-bold text-[#111111]">Thông số & tình trạng</h3>
                  <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-center justify-between rounded-xl bg-[#F8F9FA] px-4 py-2.5 text-sm"
                      >
                        <dt className="text-[#6B7280]">{spec.label}</dt>
                        <dd className="font-semibold text-[#111111]">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>

          {/* Right: Price, Actions & Seller Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-5">
              <div className="rounded-2xl border border-[#EAECEF] bg-white p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-[#FFF4EE] px-2.5 py-1 text-xs font-semibold text-[#F06428]">
                    {product.condition}
                  </span>
                  <button
                    type="button"
                    onClick={toggleFavorite}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      isFavorite
                        ? 'border-[#F06428]/30 bg-[#FFF4EE] text-[#F06428]'
                        : 'border-[#EAECEF] text-[#6B7280] hover:text-[#111111]'
                    }`}
                  >
                    <Heart
                      className="h-3.5 w-3.5"
                      fill={isFavorite ? 'currentColor' : 'none'}
                    />
                    <span>{isFavorite ? 'Đã lưu' : 'Lưu tin'}</span>
                  </button>
                </div>

                <h1 className="mt-4 text-2xl font-extrabold leading-snug tracking-tight text-[#111111]">
                  {product.title}
                </h1>

                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold tracking-tight text-[#F06428] tabular-nums">
                    {formatVND(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-[#6B7280] line-through tabular-nums">
                      {formatVND(product.originalPrice)}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#6B7280]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
                    {product.district ? `${product.district}, ` : ''}
                    {product.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                    Đăng {product.postedAt}
                  </span>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => setOfferOpen((v) => !v)}
                    className="w-full rounded-xl bg-[#F06428] py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#DC5218] cursor-pointer"
                  >
                    Gửi yêu cầu mua / Trả giá
                  </button>
                  <Link
                    to={`/messages?with=${product.seller.id}&listing=${product.id}`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#EAECEF] bg-white py-3 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#F8F9FA]"
                  >
                    <MessageSquare className="h-4 w-4" strokeWidth={1.75} />
                    <span>Nhắn tin với người bán</span>
                  </Link>
                </div>

                {/* Inline Buy Request Form */}
                {offerOpen && (
                  <form
                    onSubmit={handleSubmitOffer}
                    className="mt-4 rounded-xl border border-[#EAECEF] bg-[#F8F9FA] p-4"
                  >
                    <h3 className="text-sm font-bold text-[#111111]">
                      Đề nghị mua sản phẩm này
                    </h3>
                    <div className="mt-3 space-y-3">
                      <div>
                        <label className="block text-xs font-medium text-[#6B7280]">
                          Mức giá đề nghị (VNĐ)
                        </label>
                        <input
                          type="number"
                          required
                          value={offerPrice}
                          onChange={(e) => setOfferPrice(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-[#EAECEF] bg-white px-3.5 py-2 text-sm font-semibold text-[#111111] tabular-nums focus:border-[#F06428] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#6B7280]">
                          Lời nhắn cho người bán
                        </label>
                        <textarea
                          rows={2}
                          value={offerNote}
                          onChange={(e) => setOfferNote(e.target.value)}
                          placeholder="Ví dụ: Mình muốn hẹn xem trực tiếp tối nay..."
                          className="mt-1 w-full rounded-xl border border-[#EAECEF] bg-white px-3.5 py-2 text-sm text-[#111111] focus:border-[#F06428] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#111111] py-2.5 text-sm font-semibold text-white hover:bg-[#333333] transition-colors cursor-pointer"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>Xác nhận gửi yêu cầu</span>
                      </button>
                    </div>
                  </form>
                )}

                <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-[#F8F9FA] p-3.5 text-xs text-[#6B7280]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#15803D]" strokeWidth={1.75} />
                  <span>
                    Ưu tiên gặp mặt kiểm tra trực tiếp tại nơi công cộng và không chuyển khoản đặt cọc trước khi xác minh sản phẩm.
                  </span>
                </div>
              </div>

              {/* Seller Info Card */}
              <div className="rounded-2xl border border-[#EAECEF] bg-white p-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#111111] text-sm font-bold text-white">
                    {product.seller.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h3 className="truncate text-sm font-bold text-[#111111]">
                        {product.seller.name}
                      </h3>
                      {product.seller.verified && (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#15803D]"
                          strokeWidth={2}
                        />
                      )}
                    </div>
                    <p className="text-xs text-[#6B7280]">{product.seller.location}</p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 divide-x divide-[#EAECEF] border-t border-[#EAECEF] pt-4 text-center">
                  <div>
                    <p className="inline-flex items-center gap-1 text-sm font-bold text-[#111111] tabular-nums">
                      <Star className="h-3.5 w-3.5 text-[#F06428]" fill="currentColor" />
                      {product.seller.rating}
                    </p>
                    <p className="text-[11px] text-[#6B7280]">Đánh giá</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#111111] tabular-nums">
                      {product.seller.responseRate}
                    </p>
                    <p className="text-[11px] text-[#6B7280]">Phản hồi</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#111111] tabular-nums">
                      {product.seller.soldCount}
                    </p>
                    <p className="text-[11px] text-[#6B7280]">Đã bán</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-16 border-t border-[#EAECEF] pt-12">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold tracking-tight text-[#111111]">
              Sản phẩm tương tự
            </h2>
            <Link
              to="/marketplace"
              className="text-sm font-semibold text-[#F06428] hover:underline"
            >
              Xem thêm
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
