import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Send, Search } from 'lucide-react'
import { formatVND } from '../data/marketplaceData'

const INITIAL_BUYER_CHATS = [
  {
    id: 'b-1',
    sellerName: 'Minh Khôi Tech',
    avatar: 'MK',
    lastTime: '10 phút trước',
    product: {
      id: '1',
      title: 'iPhone 14 Pro 256GB Quốc tế',
      price: 16800000,
      image: '/iphone.png',
    },
    messages: [
      { id: '1', sender: 'me', text: 'Chào shop, máy còn hộp và cáp zin không ạ?', time: '14:10' },
      { id: '2', sender: 'them', text: 'Chào bạn, còn đủ hộp và cáp sạc zin theo máy nhé.', time: '14:12' },
    ],
  },
  {
    id: 'b-2',
    sellerName: 'Lan Anh Store',
    avatar: 'LA',
    lastTime: 'Hôm qua',
    product: {
      id: '2',
      title: 'Laptop Dell XPS 13 9315 Core i7',
      price: 21500000,
      image: '/laptop.jpg',
    },
    messages: [
      { id: '1', sender: 'me', text: 'Shop có hỗ trợ ship COD Hà Nội không?', time: '09:30' },
      { id: '2', sender: 'them', text: 'Có nhé bạn, mình giao trong ngày nội thành Hà Nội.', time: '09:35' },
    ],
  },
]

export default function ChatPage() {
  const [chats, setChats] = useState(INITIAL_BUYER_CHATS)
  const [activeId, setActiveId] = useState(INITIAL_BUYER_CHATS[0].id)
  const [search, setSearch] = useState('')
  const [draft, setDraft] = useState('')

  const activeChat = chats.find((c) => c.id === activeId) || chats[0]

  const filteredChats = chats.filter(
    (c) =>
      c.sellerName.toLowerCase().includes(search.toLowerCase()) ||
      c.product.title.toLowerCase().includes(search.toLowerCase())
  )

  const handleSend = (e) => {
    e.preventDefault()
    if (!draft.trim()) return
    const now = new Date()
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat.id
          ? {
              ...c,
              lastTime: 'Vừa xong',
              messages: [...c.messages, { id: String(Date.now()), sender: 'me', text: draft.trim(), time }],
            }
          : c
      )
    )
    setDraft('')
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#111111]">
            Tin nhắn
          </h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Trao đổi trực tiếp với người bán về tình trạng sản phẩm và hẹn giao dịch.
          </p>
        </div>
        <Link
          to="/seller/messages"
          className="text-xs font-semibold text-[#F06428] hover:underline"
        >
          Chuyển sang tin nhắn Kênh Người Bán
        </Link>
      </div>

      <div className="grid h-[600px] grid-cols-1 overflow-hidden rounded-2xl border border-[#EAECEF] bg-white md:grid-cols-12">
        {/* Conversation list */}
        <aside className="flex flex-col border-b border-[#EAECEF] md:col-span-4 md:border-b-0 md:border-r">
          <div className="border-b border-[#EAECEF] p-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm người bán hoặc sản phẩm..."
                className="w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] py-2 pl-9 pr-3 text-sm focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[#EAECEF]">
            {filteredChats.map((chat) => {
              const lastMsg = chat.messages[chat.messages.length - 1]
              const isSelected = chat.id === activeChat.id
              return (
                <button
                  key={chat.id}
                  type="button"
                  onClick={() => setActiveId(chat.id)}
                  className={`flex w-full items-start gap-3 p-4 text-left transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#FFF4EE]/60' : 'hover:bg-[#F8F9FA]'
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#111111] text-xs font-bold text-white">
                    {chat.avatar}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-bold text-[#111111]">
                        {chat.sellerName}
                      </span>
                      <span className="shrink-0 text-[11px] text-[#6B7280]">
                        {chat.lastTime}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs font-medium text-[#F06428]">
                      {chat.product.title}
                    </p>
                    <p className="mt-1 truncate text-xs text-[#6B7280]">{lastMsg?.text}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </aside>

        {/* Active chat thread */}
        <section className="flex flex-col md:col-span-8">
          <div className="flex items-center justify-between border-b border-[#EAECEF] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-xs font-bold text-white">
                {activeChat.avatar}
              </div>
              <div>
                <p className="text-sm font-bold text-[#111111]">{activeChat.sellerName}</p>
                <p className="text-xs text-[#6B7280]">Thường phản hồi trong 15 phút</p>
              </div>
            </div>
            <Link
              to={`/product/${activeChat.product.id}`}
              className="hidden items-center gap-2.5 rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-3 py-1.5 sm:flex hover:border-[#111111] transition-colors"
            >
              <img
                src={activeChat.product.image}
                alt=""
                className="h-8 w-8 rounded-lg bg-white object-contain p-0.5"
              />
              <div className="text-left leading-tight">
                <p className="max-w-44 truncate text-xs font-semibold text-[#111111]">
                  {activeChat.product.title}
                </p>
                <p className="text-[11px] font-bold text-[#F06428] tabular-nums">
                  {formatVND(activeChat.product.price)}
                </p>
              </div>
            </Link>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F8F9FA]/50 p-5">
            {activeChat.messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.sender === 'me'
                      ? 'bg-[#111111] text-white'
                      : 'border border-[#EAECEF] bg-white text-[#111111]'
                  }`}
                >
                  <p>{msg.text}</p>
                  <p
                    className={`mt-1 text-[10px] ${
                      msg.sender === 'me' ? 'text-white/60' : 'text-[#6B7280]'
                    }`}
                  >
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            className="flex items-center gap-2.5 border-t border-[#EAECEF] bg-white p-3.5"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Nhập tin nhắn..."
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
      </div>
    </div>
  )
}
