import React, { useEffect, useMemo, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Search, SlidersHorizontal, MapPin, RotateCcw, Store } from 'lucide-react'
import ProductCard from '../components/ui/ProductCard'
import {
  CATEGORIES,
  MARKETPLACE_PRODUCTS,
  PROVINCES,
} from '../data/marketplaceData'
import { remarketApi } from '../services/remarketApi'

export default function MarketplacePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') || ''
  const initialCategory = searchParams.get('category') || 'all'

  const [allProducts, setAllProducts] = useState(MARKETPLACE_PRODUCTS)
  const [query, setQuery] = useState(initialQuery)
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedProvince, setSelectedProvince] = useState('Toàn quốc')
  const [priceRange, setPriceRange] = useState('all')
  const [sortBy, setSortBy] = useState('newest')

  useEffect(() => {
    let active = true
    remarketApi.getMarketplaceListings().then(({ data }) => {
      if (active && Array.isArray(data) && data.length > 0) {
        setAllProducts(data)
      }
    })
    return () => {
      active = false
    }
  }, [])
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('remarket_favorites') || '[]')
    } catch {
      return []
    }
  })

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      localStorage.setItem('remarket_favorites', JSON.stringify(next))
      return next
    })
  }

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId)
    const next = new URLSearchParams(searchParams)
    if (catId === 'all') next.delete('category')
    else next.set('category', catId)
    setSearchParams(next, { replace: true })
  }

  const resetFilters = () => {
    setQuery('')
    setSelectedCategory('all')
    setSelectedProvince('Toàn quốc')
    setPriceRange('all')
    setSortBy('newest')
    setSearchParams({}, { replace: true })
  }

  const filteredProducts = useMemo(() => {
    let list = [...allProducts]

    if (query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q)
      )
    }

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.categoryId === selectedCategory)
    }

    if (selectedProvince !== 'Toàn quốc') {
      list = list.filter((p) => p.location === selectedProvince)
    }

    if (priceRange === 'under-2m') {
      list = list.filter((p) => p.price < 2000000)
    } else if (priceRange === '2m-10m') {
      list = list.filter((p) => p.price >= 2000000 && p.price <= 10000000)
    } else if (priceRange === 'over-10m') {
      list = list.filter((p) => p.price > 10000000)
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'popular') {
      list.sort((a, b) => (b.views || 0) - (a.views || 0))
    }

    return list
  }, [allProducts, query, selectedCategory, selectedProvince, priceRange, sortBy])

  const hasActiveFilters =
    query.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedProvince !== 'Toàn quốc' ||
    priceRange !== 'all'

  return (
    <div className="bg-white">
      {/* Top Filter & Search Strip */}
      <section className="border-b border-[#EAECEF] bg-[#F8F9FA]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#111111] sm:text-3xl">
                Chợ sản phẩm Remarket
              </h1>
              <p className="mt-1 text-sm text-[#6B7280]">
                Tìm kiếm theo danh mục, khu vực và mức giá phù hợp với nhu cầu của bạn.
              </p>
            </div>
            <Link
              to="/seller/products/new"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-[#EAECEF] bg-white px-4 py-2.5 text-sm font-semibold text-[#111111] hover:border-[#F06428] hover:text-[#F06428] transition-colors md:self-auto"
            >
              <Store className="h-4 w-4 text-[#F06428]" strokeWidth={1.75} />
              <span>Có đồ muốn bán? Đăng tin ngay</span>
            </Link>
          </div>

          {/* Unified Search + Filter Controls */}
          <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-[#EAECEF] bg-white p-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                strokeWidth={1.75}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Nhập tên sản phẩm, thương hiệu..."
                className="w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] py-2.5 pl-10 pr-3 text-sm text-[#111111] placeholder:text-[#6B7280] focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="relative md:col-span-3">
              <MapPin
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                strokeWidth={1.75}
              />
              <select
                aria-label="Chọn khu vực"
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
                className="w-full appearance-none rounded-xl border border-[#EAECEF] bg-[#F8F9FA] py-2.5 pl-10 pr-8 text-sm font-medium text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none cursor-pointer"
              >
                {PROVINCES.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Khoảng giá"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-3.5 py-2.5 text-sm font-medium text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="all">Mọi mức giá</option>
                <option value="under-2m">Dưới 2 triệu</option>
                <option value="2m-10m">2 – 10 triệu</option>
                <option value="over-10m">Trên 10 triệu</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Sắp xếp"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-3.5 py-2.5 text-sm font-medium text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="newest">Mới nhất</option>
                <option value="popular">Xem nhiều nhất</option>
                <option value="price-asc">Giá thấp → cao</option>
                <option value="price-desc">Giá cao → thấp</option>
              </select>
            </div>
          </div>

          {/* Category Pills */}
          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#111111] text-white'
                  : 'border border-[#EAECEF] bg-white text-[#6B7280] hover:border-[#111111] hover:text-[#111111]'
              }`}
            >
              Tất cả
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#F06428] text-white'
                    : 'border border-[#EAECEF] bg-white text-[#6B7280] hover:border-[#111111] hover:text-[#111111]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-[#6B7280]">
            Hiển thị{' '}
            <span className="font-bold text-[#111111] tabular-nums">
              {filteredProducts.length}
            </span>{' '}
            tin đăng phù hợp
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F06428] hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Đặt lại bộ lọc</span>
            </button>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#EAECEF] bg-[#F8F9FA] px-6 py-16 text-center">
            <SlidersHorizontal className="h-8 w-8 text-[#6B7280]" strokeWidth={1.5} />
            <h3 className="mt-4 text-base font-bold text-[#111111]">
              Không tìm thấy tin đăng phù hợp
            </h3>
            <p className="mt-1 max-w-sm text-sm text-[#6B7280]">
              Hãy thử nới lỏng khoảng giá, đổi khu vực hoặc xóa bớt từ khóa tìm kiếm.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-xl bg-[#111111] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#333333] transition-colors cursor-pointer"
            >
              Xem tất cả tin đăng
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
