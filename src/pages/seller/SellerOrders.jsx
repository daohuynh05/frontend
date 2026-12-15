import React, { useEffect, useMemo, useState } from 'react'
import { ShoppingBag, Phone, Truck, Check, X, MessageSquare } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { remarketApi } from '../../services/remarketApi'
import { formatVND } from '../../Data/marketplaceData'
import ConfirmDialog from '../../components/ui/ConfirmDialog'

const ORDER_TABS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'pending', label: 'Chờ xác nhận' },
  { id: 'negotiating', label: 'Đang giao dịch' },
  { id: 'completed', label: 'Hoàn thành' },
  { id: 'cancelled', label: 'Đã hủy' },
]

const STATUS_STYLE = {
  pending: { label: 'Chờ xác nhận', dot: 'bg-[#B45309]', text: 'text-[#B45309]', bg: 'bg-[#B45309]/10' },
  negotiating: { label: 'Đang giao dịch', dot: 'bg-[#F06428]', text: 'text-[#F06428]', bg: 'bg-[#FFF4EE]' },
  completed: { label: 'Hoàn thành', dot: 'bg-[#15803D]', text: 'text-[#15803D]', bg: 'bg-[#15803D]/10' },
  cancelled: { label: 'Đã hủy', dot: 'bg-[#DC2626]', text: 'text-[#DC2626]', bg: 'bg-[#DC2626]/10' },
}

export default function SellerOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('all')
  const [cancelTarget, setCancelTarget] = useState(null)

  useEffect(() => {
    remarketApi
      .getSellerOrders()
      .then(setOrders)
      .catch((err) => toast.error(err.response?.data?.message || 'Không thể tải đơn hàng.'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    if (activeTab === 'all') return orders
    return orders.filter((o) => o.status === activeTab)
  }, [orders, activeTab])

  const handleStatusChange = async (id, status, message) => {
    try {
      await remarketApi.updateSellerOrderStatus(id, status)
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)))
      toast.success(message)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Cập nhật trạng thái thất bại.')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#111111]">
          Đơn hàng &amp; Yêu cầu mua
        </h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Tiếp nhận đề nghị giá từ người mua, xác nhận lịch giao dịch và cập nhật đơn hoàn thành.
        </p>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-[#EAECEF] bg-white p-2">
        {ORDER_TABS.map((tab) => {
          const count =
            tab.id === 'all'
              ? orders.length
              : orders.filter((o) => o.status === tab.id).length
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#111111] text-white'
                  : 'text-[#6B7280] hover:bg-[#F8F9FA] hover:text-[#111111]'
              }`}
            >
              <span>{tab.label}</span>
              <span className="opacity-70 tabular-nums">({count})</span>
            </button>
          )
        })}
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#EAECEF] bg-white p-10 text-center text-sm text-[#6B7280]">
          Đang tải yêu cầu mua...
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#EAECEF] bg-white px-6 py-16 text-center">
          <ShoppingBag className="h-8 w-8 text-[#6B7280]" strokeWidth={1.5} />
          <h2 className="mt-4 text-base font-bold text-[#111111]">
            Chưa có yêu cầu mua nào
          </h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Khi người mua gửi đề nghị giá hoặc đặt mua sản phẩm, yêu cầu sẽ xuất hiện tại đây.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => {
            const meta = STATUS_STYLE[order.status] || STATUS_STYLE.pending
            return (
              <article
                key={order.id}
                className="rounded-2xl border border-[#EAECEF] bg-white p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAECEF] pb-3.5">
                  <div className="flex items-center gap-3 text-xs text-[#6B7280]">
                    <span className="font-bold text-[#111111] tabular-nums">
                      {order.code || order.orderCode}
                    </span>
                    <span>•</span>
                    <span>{order.createdAt}</span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${meta.bg} ${meta.text}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                    {meta.label}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
                  <div className="flex items-start gap-4 lg:col-span-7">
                    <img
                      src={order.productImage || '/iphone.png'}
                      alt=""
                      className="h-16 w-16 shrink-0 rounded-xl border border-[#EAECEF] bg-[#F8F9FA] object-contain p-1.5"
                    />
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#111111]">
                        {order.productTitle}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6B7280]">
                        <span>
                          Người mua: <strong className="text-[#111111]">{order.buyerName}</strong>
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Phone className="h-3 w-3" />
                          {order.buyerPhone}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Truck className="h-3 w-3" />
                          {order.deliveryMethod}
                        </span>
                      </div>
                      {order.note && (
                        <p className="mt-2 rounded-xl bg-[#F8F9FA] px-3 py-2 text-xs text-[#6B7280]">
                          “{order.note}”
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-4 border-t border-[#EAECEF] pt-4 lg:col-span-5 lg:items-end lg:border-t-0 lg:pt-0">
                    <div className="lg:text-right">
                      <p className="text-xs text-[#6B7280]">Giá đề nghị / Chốt</p>
                      <div className="mt-0.5 flex items-baseline gap-2 lg:justify-end">
                        <span className="text-lg font-extrabold text-[#F06428] tabular-nums">
                          {formatVND(order.offerPrice)}
                        </span>
                        {order.offerPrice !== order.listedPrice && (
                          <span className="text-xs text-[#6B7280] line-through tabular-nums">
                            {formatVND(order.listedPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        to="/seller/messages"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAECEF] px-3.5 py-2 text-xs font-semibold text-[#111111] hover:bg-[#F8F9FA] transition-colors"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>Nhắn tin</span>
                      </Link>

                      {order.status === 'pending' && (
                        <>
                          <button
                            type="button"
                            onClick={() => setCancelTarget(order)}
                            className="inline-flex items-center gap-1 rounded-xl border border-[#EAECEF] px-3.5 py-2 text-xs font-semibold text-[#DC2626] hover:bg-[#DC2626]/5 transition-colors cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" />
                            <span>Từ chối</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleStatusChange(
                                order.id,
                                'negotiating',
                                'Đã chấp nhận yêu cầu mua'
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-xl bg-[#F06428] px-4 py-2 text-xs font-semibold text-white hover:bg-[#DC5218] transition-colors cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" />
                            <span>Chấp nhận</span>
                          </button>
                        </>
                      )}

                      {order.status === 'negotiating' && (
                        <>
                          <button
                            type="button"
                            onClick={() => setCancelTarget(order)}
                            className="rounded-xl border border-[#EAECEF] px-3.5 py-2 text-xs font-semibold text-[#6B7280] hover:text-[#DC2626] transition-colors cursor-pointer"
                          >
                            Hủy đơn
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleStatusChange(
                                order.id,
                                'completed',
                                'Đã hoàn tất giao dịch'
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-xl bg-[#111111] px-4 py-2 text-xs font-semibold text-white hover:bg-[#333333] transition-colors cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" />
                            <span>Hoàn tất giao dịch</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        title="Hủy yêu cầu mua này?"
        description={
          cancelTarget
            ? `Yêu cầu mua mã ${cancelTarget.code || cancelTarget.id} từ ${cancelTarget.buyerName} sẽ chuyển sang trạng thái Đã hủy.`
            : ''
        }
        confirmLabel="Xác nhận hủy"
        onConfirm={() => {
          if (cancelTarget) {
            handleStatusChange(cancelTarget.id, 'cancelled', 'Đã hủy yêu cầu mua')
          }
          setCancelTarget(null)
        }}
        onClose={() => setCancelTarget(null)}
      />
    </div>
  )
}
