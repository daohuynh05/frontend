import React, { useState } from 'react'
import { Send, Search } from 'lucide-react'
import { sellerService } from '../../services/sellerService'
import { formatVND } from '../../data/marketplaceData'

const QUICK_REPLIES = [
  'Sản phẩm vẫn còn bạn nhé.',
  'Bạn muốn hẹn xem trực tiếp ở Quận 3 lúc mấy giờ?',
  'Giá này mình hỗ trợ bớt nhẹ xăng xe nhé.',
]

export default function SellerMessages() {
  const [conversations, setConversations] = useState(() =>
    sellerService.getConversations()
  )
  const [activeId, setActiveId] = useState(conversations[0]?.id || '')
  const [filterMode, setFilterMode] = useState('all')
  const [search, setSearch] = useState('')
  const [draft, setDraft] = useState('')

  const activeConv =
    conversations.find((c) => c.id === activeId) || conversations[0]

  const filtered = conversations.filter((c) => {
    const matchUnread = filterMode === 'all' || c.unreadCount > 0
    const matchSearch =
      !search.trim() ||
      c.buyerName.toLowerCase().includes(search.toLowerCase()) ||
      c.product.title.toLowerCase().includes(search.toLowerCase())
    return matchUnread && matchSearch
  })

  const handleSelect = (convId) => {
    setActiveId(convId)
    setConversations(sellerService.markConversationRead(convId))
  }

  const handleSend = (text) => {
    const content = (text ?? draft).trim()
    if (!content || !activeConv) return
    setConversations(sellerService.sendMessage(activeConv.id, content))
    setDraft('')
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#111111]">
          Tin nhắn với khách
        </h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Phản hồi nhanh thắc mắc và thương lượng giá kèm ngữ cảnh sản phẩm.
        </p>
      </div>

      <div className="grid h-[620px] grid-cols-1 overflow-hidden rounded-2xl border border-[#EAECEF] bg-white md:grid-cols-12">
        {/* Left Inbox */}
        <aside className="flex flex-col border-b border-[#EAECEF] md:col-span-4 md:border-b-0 md:border-r">
          <div className="space-y-2.5 border-b border-[#EAECEF] p-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm khách hàng, sản phẩm..."
                className="w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] py-2 pl-9 pr-3 text-sm focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="flex gap-1.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className={`rounded-lg px-3 py-1.5 cursor-pointer ${
                  filterMode === 'all'
                    ? 'bg-[#111111] text-white'
                    : 'bg-[#F8F9FA] text-[#6B7280] hover:text-[#111111]'
                }`}
              >
                Tất cả
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('unread')}
                className={`rounded-lg px-3 py-1.5 cursor-pointer ${
                  filterMode === 'unread'
                    ? 'bg-[#F06428] text-white'
                    : 'bg-[#F8F9FA] text-[#6B7280] hover:text-[#111111]'
                }`}
              >
                Chưa đọc
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[#EAECEF]">
            {filtered.map((conv) => {
              const lastMsg = conv.messages[conv.messages.length - 1]
              const selected = conv.id === activeConv?.id
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => handleSelect(conv.id)}
                  className={`flex w-full items-start gap-3 p-4 text-left transition-colors cursor-pointer ${
                    selected ? 'bg-[#FFF4EE]/60' : 'hover:bg-[#F8F9FA]'
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#111111] text-xs font-bold text-white">
                    {conv.buyerAvatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-bold text-[#111111]">
                        {conv.buyerName}
                      </span>
                      <span className="shrink-0 text-[11px] text-[#6B7280]">
                        {conv.lastTime}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs font-medium text-[#F06428]">
                      {conv.product.title}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <p className="truncate text-xs text-[#6B7280]">{lastMsg?.text}</p>
                      {conv.unreadCount > 0 && (
                        <span className="shrink-0 rounded-full bg-[#F06428] px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </aside>

        {/* Right Chat Window */}
        {activeConv && (
          <section className="flex flex-col md:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAECEF] px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-xs font-bold text-white">
                  {activeConv.buyerAvatar}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#111111]">{activeConv.buyerName}</p>
                  <p className="text-xs text-[#6B7280]">Khách hỏi mua sản phẩm</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-3 py-1.5">
                <img
                  src={activeConv.product.image}
                  alt=""
                  className="h-8 w-8 rounded-lg bg-white object-contain p-0.5"
                />
                <div className="leading-tight">
                  <p className="max-w-48 truncate text-xs font-semibold text-[#111111]">
                    {activeConv.product.title}
                  </p>
                  <p className="text-[11px] font-bold text-[#F06428] tabular-nums">
                    {formatVND(activeConv.product.price)}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto bg-[#F8F9FA]/50 p-5">
              {activeConv.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'seller' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      msg.sender === 'seller'
                        ? 'bg-[#111111] text-white'
                        : 'border border-[#EAECEF] bg-white text-[#111111]'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <p
                      className={`mt-1 text-[10px] ${
                        msg.sender === 'seller' ? 'text-white/60' : 'text-[#6B7280]'
                      }`}
                    >
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Reply Chips */}
            <div className="flex items-center gap-2 overflow-x-auto border-t border-[#EAECEF] bg-white px-4 py-2.5">
              {QUICK_REPLIES.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleSend(chip)}
                  className="shrink-0 rounded-full border border-[#EAECEF] bg-[#F8F9FA] px-3 py-1 text-xs font-medium text-[#6B7280] hover:border-[#F06428] hover:text-[#F06428] transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="flex items-center gap-2.5 border-t border-[#EAECEF] bg-white p-3.5"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Nhập câu trả lời cho khách..."
                className="flex-1 rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#F06428] px-4 text-sm font-semibold text-white hover:bg-[#DC5218] transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" strokeWidth={2} />
                <span className="hidden sm:inline">Gửi</span>
              </button>
            </form>
          </section>
        )}
      </div>
    </div>
  )
}
