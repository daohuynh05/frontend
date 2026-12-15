import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ArrowRight } from 'lucide-react'
import ProductCard from '../components/ui/ProductCard'
import { MARKETPLACE_PRODUCTS } from '../Data/marketplaceData'

export default function FavouritesPage() {
  const [favoriteIds, setFavoriteIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('remarket_favorites') || '[]')
      return saved.length ? saved : ['1', '2', '4']
    } catch {
      return ['1', '2', '4']
    }
  })

  const toggleFavorite = (id) => {
    setFavoriteIds((prev) => {
      const next = prev.filter((item) => item !== id)
      localStorage.setItem('remarket_favorites', JSON.stringify(next))
      return next
    })
  }

  const savedProducts = MARKETPLACE_PRODUCTS.filter((p) => favoriteIds.includes(p.id))

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAECEF] pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#111111]">
            Tin đã lưu
          </h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Danh sách các sản phẩm bạn đang quan tâm và muốn theo dõi giá.
          </p>
        </div>
        <span className="text-sm font-semibold text-[#111111] tabular-nums">
          {savedProducts.length} sản phẩm
        </span>
      </div>

      {savedProducts.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-[#EAECEF] bg-[#F8F9FA] px-6 py-16 text-center">
          <Heart className="h-8 w-8 text-[#6B7280]" strokeWidth={1.5} />
          <h2 className="mt-4 text-base font-bold text-[#111111]">
            Bạn chưa lưu tin đăng nào
          </h2>
          <p className="mt-1 max-w-sm text-sm text-[#6B7280]">
            Nhấn biểu tượng trái tim trên bất kỳ sản phẩm nào để lưu lại và so sánh sau.
          </p>
          <Link
            to="/marketplace"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#F06428] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#DC5218] transition-colors"
          >
            <span>Khám phá chợ sản phẩm</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={true}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  )
}
