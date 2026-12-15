import React, { useEffect, useMemo, useState } from 'react'
import { Star, CornerDownRight, Send } from 'lucide-react'
import { toast } from 'sonner'
import { remarketApi } from '../../services/remarketApi'

export default function SellerReviews() {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [replyDrafts, setReplyDrafts] = useState({})

  useEffect(() => {
    remarketApi
      .getSellerReviews()
      .then(setReviews)
      .catch((err) => toast.error(err.response?.data?.message || 'Không thể tải đánh giá.'))
      .finally(() => setLoading(false))
  }, [])

  const avgRating = useMemo(() => {
    if (!reviews.length) return '5.0'
    return (
      reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    ).toFixed(1)
  }, [reviews])

  const filtered = useMemo(() => {
    if (filter === 'unreplied') return reviews.filter((r) => !r.reply)
    if (filter === 'all') return reviews
    return reviews.filter((r) => r.rating === Number(filter))
  }, [reviews, filter])

  const handleReplySubmit = (reviewId) => async (e) => {
    e.preventDefault()
    const text = (replyDrafts[reviewId] || '').trim()
    if (!text) return
    try {
      await remarketApi.replySellerReview(reviewId, text)
      setReviews((prev) =>
        prev.map((r) => (r.id === reviewId ? { ...r, reply: text } : r))
      )
      setReplyDrafts((prev) => ({ ...prev, [reviewId]: '' }))
      toast.success('Đã gửi phản hồi đánh giá')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Không thể gửi phản hồi.')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#111111]">
          Đánh giá từ người mua
        </h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Theo dõi độ uy tín của gian hàng và phản hồi nhận xét từ khách hàng.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[#EAECEF] bg-white p-6 md:grid-cols-12">
        <div className="flex flex-col justify-center border-b border-[#EAECEF] pb-5 md:col-span-4 md:border-b-0 md:border-r md:pb-0 md:pr-6">
          <p className="text-xs font-semibold text-[#6B7280]">Điểm uy tín trung bình</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight text-[#111111] tabular-nums">
              {avgRating}
            </span>
            <span className="text-sm text-[#6B7280]">/ 5.0</span>
          </div>
          <div className="mt-2 flex items-center gap-0.5 text-[#F06428]">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star key={idx} className="h-4 w-4" fill="currentColor" strokeWidth={1.5} />
            ))}
          </div>
          <p className="mt-2 text-xs text-[#6B7280] tabular-nums">
            Dựa trên {reviews.length} đánh giá đã xác thực
          </p>
        </div>

        <div className="space-y-2 md:col-span-8">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = reviews.filter((r) => r.rating === star).length
            const pct = reviews.length ? Math.round((count / reviews.length) * 100) : 0
            return (
              <div key={star} className="flex items-center gap-3 text-xs">
                <span className="w-10 font-semibold text-[#111111] tabular-nums">
                  {star} sao
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F8F9FA]">
                  <div
                    style={{ width: `${pct}%` }}
                    className="h-full rounded-full bg-[#F06428]"
                  />
                </div>
                <span className="w-8 text-right text-[#6B7280] tabular-nums">{count}</span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: 'all', label: 'Tất cả' },
          { id: 'unreplied', label: 'Chưa phản hồi' },
          { id: '5', label: '5 sao' },
          { id: '4', label: '4 sao' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              filter === item.id
                ? 'bg-[#111111] text-white'
                : 'border border-[#EAECEF] bg-white text-[#6B7280] hover:text-[#111111]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#EAECEF] bg-white p-10 text-center text-sm text-[#6B7280]">
          Đang tải đánh giá...
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((review) => (
            <article
              key={review.id}
              className="rounded-2xl border border-[#EAECEF] bg-white p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-[#111111]">{review.buyerName}</p>
                  <p className="text-xs text-[#6B7280]">
                    Mua sản phẩm:{' '}
                    <span className="font-medium text-[#111111]">{review.productTitle}</span>
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-0.5 text-[#F06428]">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={1.5} />
                    ))}
                  </div>
                  <span className="text-xs text-[#6B7280] tabular-nums">{review.date}</span>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#111111]">{review.comment}</p>

              {review.reply ? (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#F8F9FA] p-3.5 text-sm">
                  <CornerDownRight className="mt-0.5 h-4 w-4 shrink-0 text-[#F06428]" />
                  <div>
                    <p className="text-xs font-bold text-[#111111]">Phản hồi của gian hàng</p>
                    <p className="mt-0.5 text-sm text-[#6B7280]">{review.reply}</p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleReplySubmit(review.id)}
                  className="mt-4 flex items-center gap-2.5"
                >
                  <input
                    type="text"
                    value={replyDrafts[review.id] || ''}
                    onChange={(e) =>
                      setReplyDrafts((prev) => ({ ...prev, [review.id]: e.target.value }))
                    }
                    placeholder="Viết lời cảm ơn hoặc phản hồi người mua..."
                    className="flex-1 rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-3.5 py-2 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#111111] px-4 py-2 text-xs font-semibold text-white hover:bg-[#333333] transition-colors cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Phản hồi</span>
                  </button>
                </form>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
