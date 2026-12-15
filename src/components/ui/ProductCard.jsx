import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, MapPin } from 'lucide-react'
import { formatVND } from '../../Data/marketplaceData'

export default function ProductCard({ product, isFavorite = false, onToggleFavorite }) {
  return (
    <article className="group relative flex flex-col rounded-2xl border border-[#EAECEF] bg-white p-3 transition-all duration-200 hover:border-[#D5D9E0] hover:shadow-[0_4px_20px_rgba(17,17,17,0.04)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F8F9FA]">
        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {product.condition && (
          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#111111] border border-[#EAECEF]">
            {product.condition}
          </span>
        )}

        {onToggleFavorite && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onToggleFavorite(product.id)
            }}
            aria-label={isFavorite ? 'Bỏ lưu tin' : 'Lưu tin yêu thích'}
            className={`absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              isFavorite
                ? 'border-[#F06428]/20 bg-[#FFF4EE] text-[#F06428]'
                : 'border-[#EAECEF] bg-white/95 text-[#6B7280] hover:text-[#111111]'
            }`}
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.75}
              fill={isFavorite ? 'currentColor' : 'none'}
            />
          </button>
        )}
      </div>

      <Link to={`/product/${product.id}`} className="mt-3 flex flex-1 flex-col">
        <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-[#111111] group-hover:text-[#F06428] transition-colors">
          {product.title}
        </h3>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-base font-extrabold tracking-tight text-[#111111] tabular-nums">
            {formatVND(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs text-[#6B7280] line-through tabular-nums">
              {formatVND(product.originalPrice)}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between pt-3 text-xs text-[#6B7280]">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            <span className="truncate">{product.location}</span>
          </span>
          <span className="shrink-0 pl-2">{product.postedAt}</span>
        </div>
      </Link>
    </article>
  )
}
