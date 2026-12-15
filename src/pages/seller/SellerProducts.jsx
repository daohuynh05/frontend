import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Plus,
  Search,
  Pencil,
  Eye,
  EyeOff,
  Trash2,
  CheckCircle2,
  Package,
} from 'lucide-react'
import { toast } from 'sonner'
import { remarketApi } from '../../services/remarketApi'
import { formatVND } from '../../data/marketplaceData'
import ConfirmDialog from '../../components/ui/ConfirmDialog'

const STATUS_TABS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'active', label: 'Đang bán' },
  { id: 'pending', label: 'Chờ duyệt' },
  { id: 'draft', label: 'Tin nháp' },
  { id: 'hidden', label: 'Đang ẩn' },
  { id: 'sold', label: 'Đã bán' },
]

const STATUS_META = {
  active: { label: 'Đang bán', dot: 'bg-[#15803D]', text: 'text-[#15803D]', bg: 'bg-[#15803D]/10' },
  pending: { label: 'Chờ duyệt', dot: 'bg-[#B45309]', text: 'text-[#B45309]', bg: 'bg-[#B45309]/10' },
  draft: { label: 'Tin nháp', dot: 'bg-[#6B7280]', text: 'text-[#6B7280]', bg: 'bg-[#F8F9FA]' },
  hidden: { label: 'Đang ẩn', dot: 'bg-[#6B7280]', text: 'text-[#6B7280]', bg: 'bg-[#F8F9FA]' },
  sold: { label: 'Đã bán', dot: 'bg-[#111111]', text: 'text-[#111111]', bg: 'bg-[#EAECEF]' },
}

export default function SellerProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [deleteTarget, setDeleteTarget] = useState(null)

  const loadProducts = async () => {
    setLoading(true)
    try {
      const list = await remarketApi.getSellerProducts()
      setProducts(list)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Không thể tải danh sách sản phẩm.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchStatus = statusFilter === 'all' || p.status === statusFilter
      const matchSearch =
        !search.trim() ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
      return matchStatus && matchSearch
    })
  }, [products, statusFilter, search])

  const handleToggleVisibility = async (product) => {
    const nextStatus = product.status === 'active' ? 'hidden' : 'active'
    try {
      await remarketApi.updateSellerProductStatus(product.id, nextStatus)
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, status: nextStatus } : p))
      )
      toast.success(
        nextStatus === 'active' ? 'Đã hiển thị lại tin đăng' : 'Đã tạm ẩn tin đăng'
      )
    } catch (error) {
      toast.error(error.response?.data?.message || 'Cập nhật trạng thái thất bại.')
    }
  }

  const handleMarkSold = async (product) => {
    try {
      await remarketApi.updateSellerProductStatus(product.id, 'sold')
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, status: 'sold' } : p))
      )
      toast.success('Đã đánh dấu sản phẩm là Đã bán')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Cập nhật thất bại.')
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    try {
      await remarketApi.deleteSellerProduct(deleteTarget.id)
      setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id))
      toast.success('Đã xóa tin đăng khỏi cơ sở dữ liệu')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Xóa tin đăng thất bại.')
    } finally {
      setDeleteTarget(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#111111]">
            Quản lý sản phẩm
          </h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Đăng tin mới, chỉnh sửa giá bán và cập nhật trạng thái hiển thị trực tiếp trên hệ thống.
          </p>
        </div>
        <Link
          to="/seller/products/new"
          className="inline-flex items-center gap-2 self-start rounded-xl bg-[#F06428] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#DC5218] transition-colors sm:self-auto"
        >
          <Plus className="h-4 w-4" strokeWidth={2.25} />
          <span>Đăng sản phẩm mới</span>
        </Link>
      </div>

      <div className="rounded-2xl border border-[#EAECEF] bg-white p-4">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {STATUS_TABS.map((tab) => {
              const count =
                tab.id === 'all'
                  ? products.length
                  : products.filter((p) => p.status === tab.id).length
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    statusFilter === tab.id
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

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm theo tên hoặc danh mục..."
              className="w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] py-2 pl-10 pr-3 text-sm focus:border-[#F06428] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#EAECEF] bg-white">
        {loading ? (
          <div className="p-10 text-center text-sm text-[#6B7280]">
            Đang tải danh sách sản phẩm...
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <Package className="h-8 w-8 text-[#6B7280]" strokeWidth={1.5} />
            <h3 className="mt-4 text-base font-bold text-[#111111]">
              Không có sản phẩm nào trong mục này
            </h3>
            <p className="mt-1 text-sm text-[#6B7280]">
              Bạn có thể đăng tin bán mới hoặc chuyển sang tab trạng thái khác.
            </p>
            <Link
              to="/seller/products/new"
              className="mt-5 rounded-xl bg-[#F06428] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#DC5218]"
            >
              Đăng sản phẩm mới
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#EAECEF] bg-[#F8F9FA]/60 text-xs font-semibold text-[#6B7280]">
                  <th className="px-5 py-3.5">Sản phẩm</th>
                  <th className="px-4 py-3.5">Giá bán</th>
                  <th className="px-4 py-3.5">Trạng thái</th>
                  <th className="px-4 py-3.5 text-right">Lượt xem</th>
                  <th className="px-5 py-3.5 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAECEF]">
                {filtered.map((product) => {
                  const meta = STATUS_META[product.status] || STATUS_META.draft
                  return (
                    <tr key={product.id} className="hover:bg-[#F8F9FA]/60 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={product.image}
                            alt=""
                            className="h-12 w-12 shrink-0 rounded-xl border border-[#EAECEF] bg-[#F8F9FA] object-contain p-1"
                          />
                          <div className="min-w-0">
                            <p className="max-w-xs truncate font-semibold text-[#111111]">
                              {product.title}
                            </p>
                            <p className="mt-0.5 text-xs text-[#6B7280]">
                              {product.category} • Đăng {product.createdAt}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-bold text-[#111111] tabular-nums">
                        {formatVND(product.price)}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${meta.bg} ${meta.text}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                          {meta.label}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right text-[#6B7280] tabular-nums">
                        {product.views}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            to={`/seller/products/${product.id}/edit`}
                            title="Chỉnh sửa"
                            className="rounded-lg border border-[#EAECEF] p-2 text-[#6B7280] hover:border-[#111111] hover:text-[#111111] transition-colors"
                          >
                            <Pencil className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </Link>

                          {product.status !== 'sold' && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleToggleVisibility(product)}
                                title={product.status === 'active' ? 'Tạm ẩn tin' : 'Hiển thị lại'}
                                className="rounded-lg border border-[#EAECEF] p-2 text-[#6B7280] hover:border-[#111111] hover:text-[#111111] transition-colors cursor-pointer"
                              >
                                {product.status === 'active' ? (
                                  <EyeOff className="h-3.5 w-3.5" strokeWidth={1.75} />
                                ) : (
                                  <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleMarkSold(product)}
                                title="Đánh dấu đã bán"
                                className="rounded-lg border border-[#EAECEF] p-2 text-[#6B7280] hover:border-[#15803D] hover:text-[#15803D] transition-colors cursor-pointer"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                              </button>
                            </>
                          )}

                          <button
                            type="button"
                            onClick={() => setDeleteTarget(product)}
                            title="Xóa tin"
                            className="rounded-lg border border-[#EAECEF] p-2 text-[#6B7280] hover:border-[#DC2626] hover:text-[#DC2626] transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Xóa tin đăng này?"
        description={
          deleteTarget
            ? `Tin "${deleteTarget.title}" sẽ bị xóa khỏi danh sách sản phẩm của bạn.`
            : ''
        }
        confirmLabel="Xóa tin"
        onConfirm={handleDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  )
}
