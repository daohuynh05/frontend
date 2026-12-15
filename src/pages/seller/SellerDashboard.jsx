import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  TrendingUp,
  ShoppingBag,
  Package,
  Star,
  ArrowRight,
  Eye,
} from 'lucide-react'
import { remarketApi } from '../../services/remarketApi'
import { formatVND } from '../../Data/marketplaceData'

export default function SellerDashboard() {
  const [chartMetric, setChartMetric] = useState('revenue')
  const [loading, setLoading] = useState(true)
  const [dashboard, setDashboard] = useState({
    kpis: {
      monthlyRevenue: 0,
      pendingOrders: 0,
      activeListings: 0,
      totalViews: 0,
      avgRating: '5.0',
      reviewCount: 0,
    },
    weeklyChart: [],
  })
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])

  useEffect(() => {
    let active = true
    Promise.all([
      remarketApi.getSellerDashboard(),
      remarketApi.getSellerOrders(),
      remarketApi.getSellerProducts(),
    ])
      .then(([dashData, ordersData, productsData]) => {
        if (!active) return
        setDashboard(dashData)
        setOrders(ordersData)
        setProducts(productsData)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const { kpis, weeklyChart } = dashboard
  const pendingOrders = orders.filter(
    (o) => o.status === 'pending' || o.status === 'negotiating'
  )
  const topProducts = [...products]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 4)

  const maxVal = Math.max(
    ...weeklyChart.map((d) => (chartMetric === 'revenue' ? d.revenue : d.views)),
    1
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#111111]">
            Tổng quan gian hàng
          </h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Dữ liệu trực tiếp từ MongoDB: doanh thu, yêu cầu mua mới và hiệu suất tin đăng.
          </p>
        </div>
        <span className="text-xs font-medium text-[#6B7280]">
          {loading ? 'Đang tải dữ liệu...' : 'Đã đồng bộ với máy chủ'}
        </span>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#EAECEF] bg-white p-5">
          <div className="flex items-center justify-between text-[#6B7280]">
            <span className="text-xs font-semibold">Doanh thu hoàn tất</span>
            <TrendingUp className="h-4 w-4 text-[#F06428]" strokeWidth={1.75} />
          </div>
          <p className="mt-3 text-2xl font-extrabold tracking-tight text-[#111111] tabular-nums">
            {formatVND(kpis.monthlyRevenue)}
          </p>
          <p className="mt-1 text-xs font-medium text-[#15803D]">Đơn đã chốt trên hệ thống</p>
        </div>

        <div className="rounded-2xl border border-[#EAECEF] bg-white p-5">
          <div className="flex items-center justify-between text-[#6B7280]">
            <span className="text-xs font-semibold">Yêu cầu mua cần xử lý</span>
            <ShoppingBag className="h-4 w-4 text-[#F06428]" strokeWidth={1.75} />
          </div>
          <p className="mt-3 text-2xl font-extrabold tracking-tight text-[#111111] tabular-nums">
            {kpis.pendingOrders}
          </p>
          <Link
            to="/seller/orders"
            className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#F06428] hover:underline"
          >
            <span>Xử lý ngay</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="rounded-2xl border border-[#EAECEF] bg-white p-5">
          <div className="flex items-center justify-between text-[#6B7280]">
            <span className="text-xs font-semibold">Tin đang hiển thị</span>
            <Package className="h-4 w-4 text-[#111111]" strokeWidth={1.75} />
          </div>
          <p className="mt-3 text-2xl font-extrabold tracking-tight text-[#111111] tabular-nums">
            {kpis.activeListings}
          </p>
          <p className="mt-1 text-xs text-[#6B7280] tabular-nums">
            {kpis.totalViews.toLocaleString('vi-VN')} lượt xem tổng
          </p>
        </div>

        <div className="rounded-2xl border border-[#EAECEF] bg-white p-5">
          <div className="flex items-center justify-between text-[#6B7280]">
            <span className="text-xs font-semibold">Đánh giá gian hàng</span>
            <Star className="h-4 w-4 text-[#F06428]" fill="currentColor" strokeWidth={1.5} />
          </div>
          <p className="mt-3 text-2xl font-extrabold tracking-tight text-[#111111] tabular-nums">
            {kpis.avgRating} <span className="text-sm font-medium text-[#6B7280]">/ 5.0</span>
          </p>
          <p className="mt-1 text-xs text-[#6B7280] tabular-nums">
            Từ {kpis.reviewCount} người mua
          </p>
        </div>
      </div>

      {/* Chart + Pending Orders */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-[#EAECEF] bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#111111]">Hiệu suất 7 ngày qua</h2>
              <p className="text-xs text-[#6B7280]">
                {chartMetric === 'revenue'
                  ? 'Giá trị giao dịch ước tính (triệu VNĐ)'
                  : 'Lượt xem sản phẩm theo ngày'}
              </p>
            </div>
            <div className="inline-flex rounded-xl border border-[#EAECEF] bg-[#F8F9FA] p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setChartMetric('revenue')}
                className={`rounded-lg px-3 py-1.5 transition-colors cursor-pointer ${
                  chartMetric === 'revenue'
                    ? 'bg-white text-[#111111] shadow-xs'
                    : 'text-[#6B7280] hover:text-[#111111]'
                }`}
              >
                Doanh thu
              </button>
              <button
                type="button"
                onClick={() => setChartMetric('views')}
                className={`rounded-lg px-3 py-1.5 transition-colors cursor-pointer ${
                  chartMetric === 'views'
                    ? 'bg-white text-[#111111] shadow-xs'
                    : 'text-[#6B7280] hover:text-[#111111]'
                }`}
              >
                Lượt xem
              </button>
            </div>
          </div>

          <div className="mt-8 flex h-52 items-end justify-between gap-3 pt-4">
            {weeklyChart.map((item) => {
              const value = chartMetric === 'revenue' ? item.revenue : item.views
              const pct = Math.max(12, Math.round((value / maxVal) * 100))
              return (
                <div key={item.day} className="group flex flex-1 flex-col items-center gap-2">
                  <span className="text-[11px] font-semibold text-[#6B7280] opacity-0 transition-opacity group-hover:opacity-100 tabular-nums">
                    {chartMetric === 'revenue' ? `${value}tr` : value}
                  </span>
                  <div className="flex h-36 w-full items-end justify-center">
                    <div
                      style={{ height: `${pct}%` }}
                      className="w-full max-w-10 rounded-t-xl bg-[#111111] transition-colors group-hover:bg-[#F06428]"
                    />
                  </div>
                  <span className="text-xs font-medium text-[#6B7280]">{item.day}</span>
                </div>
              )
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-[#EAECEF] bg-white p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#111111]">Yêu cầu mua gần đây</h2>
            <Link
              to="/seller/orders"
              className="text-xs font-semibold text-[#F06428] hover:underline"
            >
              Xem tất cả
            </Link>
          </div>

          {pendingOrders.length === 0 ? (
            <p className="mt-8 text-center text-sm text-[#6B7280]">
              Hiện không có yêu cầu mua nào chờ xử lý.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-[#EAECEF]">
              {pendingOrders.map((order) => (
                <div key={order.id} className="py-3.5 first:pt-1 last:pb-0">
                  <div className="flex items-start gap-3">
                    <img
                      src={order.productImage || '/iphone.png'}
                      alt=""
                      className="h-11 w-11 shrink-0 rounded-xl border border-[#EAECEF] bg-[#F8F9FA] object-contain p-1"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#111111]">
                        {order.productTitle}
                      </p>
                      <p className="mt-0.5 text-xs text-[#6B7280]">
                        {order.buyerName} •{' '}
                        <span className="font-bold text-[#F06428] tabular-nums">
                          {formatVND(order.offerPrice)}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Top Viewed Listings */}
      <section className="rounded-2xl border border-[#EAECEF] bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#111111]">Tin đăng được xem nhiều</h2>
          <Link
            to="/seller/products"
            className="text-xs font-semibold text-[#F06428] hover:underline"
          >
            Quản lý sản phẩm
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#EAECEF] text-xs font-semibold text-[#6B7280]">
                <th className="py-3 pr-4">Sản phẩm</th>
                <th className="px-4 py-3">Danh mục</th>
                <th className="px-4 py-3 text-right">Giá bán</th>
                <th className="py-3 pl-4 text-right">Lượt xem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAECEF]">
              {topProducts.map((p) => (
                <tr key={p.id} className="hover:bg-[#F8F9FA]/70">
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.image}
                        alt=""
                        className="h-10 w-10 rounded-lg border border-[#EAECEF] bg-[#F8F9FA] object-contain p-1"
                      />
                      <span className="max-w-xs truncate font-semibold text-[#111111]">
                        {p.title}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-[#6B7280]">{p.category}</td>
                  <td className="px-4 py-3.5 text-right font-bold text-[#111111] tabular-nums">
                    {formatVND(p.price)}
                  </td>
                  <td className="py-3.5 pl-4 text-right text-[#6B7280] tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Eye className="h-3.5 w-3.5" />
                      {p.views}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
