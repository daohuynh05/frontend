import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  ShieldCheck,
  Smartphone,
  Laptop,
  Armchair,
  Refrigerator,
  Camera,
  Shirt,
  Bike,
  Watch,
  Menu,
  X,
  Store,
  Check,
} from 'lucide-react'
import heroImage from '../assets/hero-remarket.jpg'
import BrandLogo from '../components/ui/BrandLogo'
import ProductCard from '../components/ui/ProductCard'
import Footer from '../components/Footer'
import {
  CATEGORIES,
  MARKETPLACE_PRODUCTS,
  HERO_CAROUSEL_ITEMS,
  COMMUNITY_REVIEWS,
} from '../Data/marketplaceData'

const CATEGORY_ICONS = {
  'dien-thoai': Smartphone,
  laptop: Laptop,
  'noi-that': Armchair,
  'do-gia-dung': Refrigerator,
  'may-anh': Camera,
  'thoi-trang': Shirt,
  'xe-co': Bike,
  'phu-kien': Watch,
}

function SparkleMark({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0C12 7.5 16.5 12 24 12C16.5 12 12 16.5 12 24C12 16.5 7.5 12 0 12C7.5 12 12 7.5 12 0Z" />
    </svg>
  )
}

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [carouselIndex, setCarouselIndex] = useState(0)
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('remarket_favorites') || '[]')
    } catch {
      return []
    }
  })

  const visibleCount = 3
  const maxIndex = Math.max(0, HERO_CAROUSEL_ITEMS.length - visibleCount)

  const handlePrev = () => {
    setCarouselIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  const handleNext = () => {
    setCarouselIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      localStorage.setItem('remarket_favorites', JSON.stringify(next))
      return next
    })
  }

  const visibleCarouselItems = HERO_CAROUSEL_ITEMS.slice(
    carouselIndex,
    carouselIndex + visibleCount
  )

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {/* Minimalist Top Header (matching reference layout) */}
      <header className="sticky top-0 z-40 border-b border-[#EAECEF] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandLogo size="lg" />

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#111111] md:flex">
            <Link to="/marketplace" className="hover:text-[#F06428] transition-colors">
              Khám phá chợ
            </Link>
            <a href="#categories" className="hover:text-[#F06428] transition-colors">
              Danh mục
            </a>
            <a href="#how-it-works" className="hover:text-[#F06428] transition-colors">
              Cách hoạt động
            </a>
            <Link to="/seller" className="hover:text-[#F06428] transition-colors">
              Kênh Người Bán
            </Link>
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <Link
              to="/login"
              className="text-sm font-semibold text-[#6B7280] hover:text-[#111111] transition-colors"
            >
              Đăng nhập
            </Link>
            <Link
              to="/seller/products/new"
              className="rounded-xl bg-[#F06428] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#DC5218]"
            >
              Đăng tin bán
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-xl border border-[#EAECEF] p-2 text-[#111111] md:hidden"
            aria-label="Mở menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="border-t border-[#EAECEF] bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col space-y-3 text-sm font-medium">
              <Link
                to="/marketplace"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[#111111]"
              >
                Khám phá chợ
              </Link>
              <a
                href="#categories"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[#111111]"
              >
                Danh mục
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[#111111]"
              >
                Cách hoạt động
              </a>
              <Link
                to="/seller"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[#111111]"
              >
                Kênh Người Bán
              </Link>
              <div className="flex items-center gap-3 pt-2 border-t border-[#EAECEF]">
                <Link
                  to="/login"
                  className="flex-1 rounded-xl border border-[#EAECEF] py-2.5 text-center font-semibold text-[#111111]"
                >
                  Đăng nhập
                </Link>
                <Link
                  to="/seller/products/new"
                  className="flex-1 rounded-xl bg-[#F06428] py-2.5 text-center font-semibold text-white"
                >
                  Đăng tin bán
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section — Asymmetric Split with Cutout Visual (reference-faithful) */}
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Typography & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative lg:col-span-5"
          >
            <div className="relative inline-block">
              <SparkleMark className="absolute -right-6 -top-3 hidden h-3.5 w-3.5 text-[#111111] sm:block" />
              <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-[#111111] sm:text-5xl lg:text-[56px]">
                Mua Bán &amp;
                <br />
                Tái Sinh Đồ Cũ
              </h1>
            </div>

            <p className="mt-5 max-w-md text-base leading-relaxed text-[#6B7280] sm:text-[17px]">
              Chọn lọc những món đồ công nghệ, nội thất và thời trang còn tốt với giá hợp lý — kết nối trực tiếp, minh bạch và không rườm rà.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/marketplace"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#F06428] py-3.5 pl-6 pr-4 text-sm font-bold tracking-wide text-white transition-colors hover:bg-[#DC5218]"
              >
                <span>KHÁM PHÁ NGAY</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#F06428] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
              </Link>

              <Link
                to="/seller"
                className="inline-flex items-center gap-2 rounded-xl border border-[#EAECEF] bg-white px-5 py-3.5 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#F8F9FA]"
              >
                <Store className="h-4 w-4 text-[#F06428]" strokeWidth={1.75} />
                <span>Mở kênh người bán</span>
              </Link>
            </div>

            <div className="mt-8 hidden justify-end pr-12 lg:flex">
              <SparkleMark className="h-6 w-6 text-[#111111]" />
            </div>
          </motion.div>

          {/* Right Rounded Hero Photo + Frosted Badge + Cutout Social Proof */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-[28px] bg-[#F8F9FA] lg:rounded-[32px]">
              <img
                src={heroImage}
                alt="Không gian đồ cũ tuyển chọn tối giản trên Remarket"
                fetchPriority="high"
                className="aspect-[16/10] w-full object-cover"
              />

              {/* Single intentional frosted-glass badge on real imagery */}
              <div className="absolute right-4 top-4 flex items-center gap-2.5 rounded-full bg-black/35 px-3.5 py-2 text-white backdrop-blur-md sm:right-6 sm:top-6">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F06428] text-white">
                  <ShieldCheck className="h-4 w-4" strokeWidth={2} />
                </span>
                <div className="pr-1 leading-tight">
                  <p className="text-xs font-semibold">Tin đăng minh bạch</p>
                  <p className="text-[11px] text-white/80">Kiểm duyệt mỗi ngày</p>
                </div>
              </div>

              {/* Signature bottom-right inverted cutout notch */}
              <div className="absolute bottom-0 right-0 rounded-tl-[26px] bg-white pl-5 pt-4 pr-5 pb-2 sm:pl-6 sm:pt-5 sm:pr-6">
                <div className="flex items-center gap-3.5 whitespace-nowrap">
                  <div className="flex -space-x-2.5">
                    {['MK', 'LA', 'HN'].map((initials, idx) => (
                      <div
                        key={initials}
                        className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-xs font-bold ${
                          idx === 0
                            ? 'bg-[#111111] text-white'
                            : idx === 1
                              ? 'bg-[#F06428] text-white'
                              : 'bg-[#EAECEF] text-[#111111]'
                        }`}
                      >
                        {initials}
                      </div>
                    ))}
                  </div>
                  <div className="leading-tight">
                    <p className="text-lg font-extrabold tracking-tight text-[#111111] tabular-nums">
                      100k+
                    </p>
                    <p className="text-xs text-[#6B7280]">Người dùng tin chọn</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Horizontal Featured Strip — Directly below Hero (matching reference) */}
      <section className="border-y border-[#EAECEF] bg-[#F8F9FA] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Xem tin trước"
              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#EAECEF] bg-white text-[#6B7280] transition-colors hover:border-[#111111] hover:text-[#111111] sm:flex cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} />
            </button>

            <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-3">
              {visibleCarouselItems.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  className="group flex items-center gap-3.5 rounded-2xl border border-[#EAECEF] bg-white p-3 transition-all hover:border-[#D5D9E0] card-elevated"
                >
                  <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F8F9FA] p-1.5">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold text-[#111111] group-hover:text-[#F06428] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-[#6B7280] tabular-nums">
                      {item.subtitle}
                    </p>
                    <div className="mt-1.5 flex items-center gap-1">
                      <div className="flex items-center text-[#F06428]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3 w-3"
                            fill="currentColor"
                            strokeWidth={1.5}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] text-[#6B7280] tabular-nums">
                        ({item.reviews} đánh giá)
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Xem tin tiếp theo"
              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#EAECEF] bg-white text-[#F06428] transition-colors hover:border-[#F06428] hover:bg-[#FFF4EE] sm:flex cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      </section>

      {/* Categories Grid — Clean Minimalist Directory */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#F06428]">
              Danh mục phổ biến
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#111111] sm:text-3xl">
              Tìm đúng món đồ bạn cần
            </h2>
          </div>
          <Link
            to="/marketplace"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#F06428] transition-colors"
          >
            <span>Xem tất cả danh mục</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || Smartphone
            return (
              <Link
                key={cat.id}
                to={`/marketplace?category=${cat.id}`}
                className="group flex flex-col rounded-2xl border border-[#EAECEF] bg-white p-5 transition-all hover:border-[#F06428]/40 hover:shadow-[0_4px_20px_rgba(17,17,17,0.04)]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F9FA] text-[#111111] transition-colors group-hover:bg-[#FFF4EE] group-hover:text-[#F06428]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="text-xs font-semibold text-[#6B7280] tabular-nums">
                    {cat.count.toLocaleString('vi-VN')} tin
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#111111] group-hover:text-[#F06428] transition-colors">
                  {cat.name}
                </h3>
                <p className="mt-1 line-clamp-1 text-xs text-[#6B7280]">
                  {cat.description}
                </p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Curated Marketplace Preview */}
      <section className="border-t border-[#EAECEF] bg-[#F8F9FA]/60 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#F06428]">
                Mới lên sàn
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#111111] sm:text-3xl">
                Tin đăng nổi bật hôm nay
              </h2>
            </div>
            <Link
              to="/marketplace"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAECEF] bg-white px-4 py-2.5 text-sm font-semibold text-[#111111] hover:border-[#111111] transition-colors"
            >
              <span>Vào chợ Remarket</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MARKETPLACE_PRODUCTS.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works — Editorial Numbered Steps (no cliché SaaS icon-circles) */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#F06428]">
            Quy trình gọn nhẹ
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#111111] sm:text-3xl">
            Ba bước để trao đổi món đồ cũ
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 divide-y divide-[#EAECEF] border-y border-[#EAECEF] md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            {
              step: '01',
              title: 'Đăng tin trong 1 phút',
              body: 'Chụp vài tấm ảnh thật, chọn tình trạng thực tế và mức giá mong muốn. Tin hiển thị ngay theo khu vực của bạn.',
            },
            {
              step: '02',
              title: 'Nhắn tin & thương lượng trực tiếp',
              body: 'Trao đổi thẳng với người mua hoặc người bán ngay trong hộp chat đính kèm thông tin sản phẩm, không qua trung gian.',
            },
            {
              step: '03',
              title: 'Kiểm tra và chốt giao dịch',
              body: 'Hẹn gặp kiểm tra trực tiếp hoặc giao nhận COD theo thỏa thuận. Đánh giá sau giao dịch giúp cộng đồng minh bạch hơn.',
            },
          ].map((item) => (
            <div key={item.step} className="py-8 md:px-8 first:md:pl-0 last:md:pr-0">
              <span className="text-3xl font-extrabold tracking-tight text-[#EAECEF] tabular-nums">
                {item.step}
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#111111]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Seller Center Spotlight Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="overflow-hidden rounded-[28px] bg-[#111111] px-6 py-12 text-white sm:px-12 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#F06428]">
                Kênh Người Bán Remarket
              </span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                Quản lý gian hàng đồ cũ gọn gàng trên một màn hình.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                Dù bạn chỉ thanh lý vài món đồ cá nhân hay vận hành cửa hàng đồ lướt chuyên nghiệp, Kênh Người Bán cung cấp đầy đủ công cụ theo dõi tin đăng, yêu cầu mua và tin nhắn khách hàng.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  'Bảng điều khiển doanh thu & lượt xem',
                  'Quản lý trạng thái tin đăng trực quan',
                  'Tiếp nhận & xử lý yêu cầu mua nhanh',
                  'Hộp chat khách hàng đính kèm sản phẩm',
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-sm text-white/85">
                    <Check className="h-4 w-4 shrink-0 text-[#F06428]" strokeWidth={2.5} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/seller"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F06428] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#DC5218]"
                >
                  <span>Vào Kênh Người Bán</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
                </Link>
                <Link
                  to="/seller/products/new"
                  className="rounded-xl border border-white/15 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Đăng tin đầu tiên
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs text-white/60">Doanh thu tháng này</p>
                    <p className="mt-1 text-2xl font-extrabold tracking-tight tabular-nums">
                      26.650.000₫
                    </p>
                  </div>
                  <span className="rounded-lg bg-[#F06428]/20 px-2.5 py-1 text-xs font-semibold text-[#F06428] tabular-nums">
                    +18% tháng trước
                  </span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white/5 p-3.5">
                    <p className="text-xs text-white/60">Yêu cầu mua mới</p>
                    <p className="mt-1 text-xl font-bold tabular-nums">12</p>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3.5">
                    <p className="text-xs text-white/60">Đánh giá shop</p>
                    <p className="mt-1 text-xl font-bold tabular-nums">4.9 / 5</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Reviews */}
      <section className="border-t border-[#EAECEF] bg-[#F8F9FA] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F06428]">
              Phản hồi thực tế
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#111111] sm:text-3xl">
              Cộng đồng nói gì về Remarket
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {COMMUNITY_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col rounded-2xl border border-[#EAECEF] bg-white p-6"
              >
                <div className="flex items-center gap-0.5 text-[#F06428]">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={1.5} />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#111111]">
                  “{review.content}”
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-[#EAECEF] pt-4">
                  <div>
                    <p className="text-sm font-bold text-[#111111]">{review.author}</p>
                    <p className="text-xs text-[#6B7280]">{review.role}</p>
                  </div>
                  <span className="rounded-lg bg-[#F8F9FA] px-2.5 py-1 text-xs font-medium text-[#6B7280]">
                    {review.item}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
