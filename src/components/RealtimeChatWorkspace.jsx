import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Send, Search, MessageSquare, CheckCheck } from 'lucide-react'
import { toast } from 'sonner'
import { remarketApi } from '../services/remarketApi'
import { getSocket } from '../services/socketClient'
import { formatVND } from '../Data/marketplaceData'

const SELLER_QUICK_REPLIES = [
  'Sản phẩm vẫn còn bạn nhé.',
  'Bạn muốn hẹn xem trực tiếp lúc mấy giờ?',
  'Mình hỗ trợ bớt nhẹ cho bạn thiện chí nhé.',
]

function formatMsgTime(ts) {
  if (!ts) return ''
  const d = new Date(ts)
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

export default function RealtimeChatWorkspace({ mode = 'buyer' }) {
  const [searchParams] = useSearchParams()
  const targetUserId = searchParams.get('with')
  const targetListingId = searchParams.get('listing')

  const currentUser = remarketApi.getStoredUser()
  const currentUserId = currentUser?._id || currentUser?.id

  const [conversations, setConversations] = useState([])
  const [activeOtherId, setActiveOtherId] = useState(targetUserId || '')
  const [messages, setMessages] = useState([])
  const [loadingConvs, setLoadingConvs] = useState(true)
  const [loadingMsgs, setLoadingMsgs] = useState(false)
  const [filterMode, setFilterMode] = useState('all')
  const [search, setSearch] = useState('')
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)
  const [typingUserId, setTypingUserId] = useState(null)
  const [socketConnected, setSocketConnected] = useState(false)

  const bottomRef = useRef(null)
  const typingTimerRef = useRef(null)
  const activeOtherIdRef = useRef(activeOtherId)
  activeOtherIdRef.current = activeOtherId

  const refreshConversations = async () => {
    try {
      const list = await remarketApi.getConversations()
      setConversations(list)
      return list
    } catch {
      return []
    }
  }

  // Initial load + optional ?with=<sellerId>&listing=<listingId>
  useEffect(() => {
    if (!currentUserId) {
      setLoadingConvs(false)
      return
    }

    let mounted = true
    const init = async () => {
      setLoadingConvs(true)
      try {
        if (targetUserId && targetUserId !== currentUserId && /^[a-f0-9]{24}$/i.test(targetUserId)) {
          await remarketApi.findOrCreateConversation({
            receiverId: targetUserId,
            listingId: targetListingId || undefined,
          })
        }
        const list = await remarketApi.getConversations()
        if (!mounted) return
        setConversations(list)

        if (targetUserId) {
          setActiveOtherId(targetUserId)
        } else if (list.length > 0 && !activeOtherIdRef.current) {
          setActiveOtherId(list[0].otherParticipant?._id || '')
        }
      } catch (error) {
        if (mounted) {
          toast.error(error.response?.data?.message || 'Không thể tải danh sách hội thoại.')
        }
      } finally {
        if (mounted) setLoadingConvs(false)
      }
    }

    init()
    return () => {
      mounted = false
    }
  }, [currentUserId, targetUserId, targetListingId])

  // Load messages when active conversation changes
  useEffect(() => {
    if (!currentUserId || !activeOtherId) {
      setMessages([])
      return
    }

    let mounted = true
    setLoadingMsgs(true)
    remarketApi
      .getMessages(activeOtherId)
      .then((msgs) => {
        if (!mounted) return
        setMessages(msgs)
        setConversations((prev) =>
          prev.map((c) =>
            c.otherParticipant?._id === activeOtherId ? { ...c, unreadCount: 0 } : c
          )
        )
      })
      .catch(() => {
        if (mounted) setMessages([])
      })
      .finally(() => {
        if (mounted) setLoadingMsgs(false)
      })

    return () => {
      mounted = false
    }
  }, [currentUserId, activeOtherId])

  // Socket.IO realtime listeners
  useEffect(() => {
    if (!currentUserId) return
    const socket = getSocket()
    if (!socket) return

    const onConnect = () => setSocketConnected(true)
    const onDisconnect = () => setSocketConnected(false)

    const onNewMessage = (msg) => {
      const msgSender = String(msg.senderId)
      const msgReceiver = String(msg.receiverId)
      const partnerId = msgSender === String(currentUserId) ? msgReceiver : msgSender

      if (partnerId === String(activeOtherIdRef.current)) {
        setMessages((prev) => {
          if (prev.some((m) => String(m._id) === String(msg._id))) return prev
          return [...prev, msg]
        })
        if (msgReceiver === String(currentUserId)) {
          remarketApi.markConversationRead(partnerId).catch(() => {})
        }
      }
      refreshConversations()
    }

    const onUserTyping = ({ senderId }) => {
      if (String(senderId) === String(activeOtherIdRef.current)) {
        setTypingUserId(String(senderId))
      }
    }

    const onUserStopTyping = ({ senderId }) => {
      if (String(senderId) === String(activeOtherIdRef.current)) {
        setTypingUserId(null)
      }
    }

    const onMessagesRead = ({ readerId }) => {
      if (String(readerId) === String(activeOtherIdRef.current)) {
        setMessages((prev) => prev.map((m) => ({ ...m, isRead: true })))
      }
    }

    setSocketConnected(socket.connected)
    socket.on('connect', onConnect)
    socket.on('disconnect', onDisconnect)
    socket.on('newMessage', onNewMessage)
    socket.on('userTyping', onUserTyping)
    socket.on('userStopTyping', onUserStopTyping)
    socket.on('messagesRead', onMessagesRead)

    return () => {
      socket.off('connect', onConnect)
      socket.off('disconnect', onDisconnect)
      socket.off('newMessage', onNewMessage)
      socket.off('userTyping', onUserTyping)
      socket.off('userStopTyping', onUserStopTyping)
      socket.off('messagesRead', onMessagesRead)
    }
  }, [currentUserId])

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typingUserId])

  const activeConversation = useMemo(
    () => conversations.find((c) => c.otherParticipant?._id === activeOtherId) || null,
    [conversations, activeOtherId]
  )

  const filteredConversations = useMemo(() => {
    return conversations.filter((c) => {
      const matchUnread = filterMode === 'all' || (c.unreadCount || 0) > 0
      const name = c.otherParticipant?.displayName || ''
      const title = c.listing?.title || ''
      const matchSearch =
        !search.trim() ||
        name.toLowerCase().includes(search.toLowerCase()) ||
        title.toLowerCase().includes(search.toLowerCase())
      return matchUnread && matchSearch
    })
  }, [conversations, filterMode, search])

  const handleTypingChange = (val) => {
    setDraft(val)
    const socket = getSocket()
    if (!socket || !activeOtherId) return
    socket.emit('typing', { receiverId: activeOtherId })
    clearTimeout(typingTimerRef.current)
    typingTimerRef.current = setTimeout(() => {
      socket.emit('stopTyping', { receiverId: activeOtherId })
    }, 1200)
  }

  const handleSend = async (overrideText) => {
    const text = (overrideText ?? draft).trim()
    if (!text || !activeOtherId || sending) return

    setSending(true)
    try {
      const sent = await remarketApi.sendMessage({
        receiverId: activeOtherId,
        message: text,
        listingId: activeConversation?.listing?._id || targetListingId || undefined,
      })
      setMessages((prev) => {
        if (prev.some((m) => String(m._id) === String(sent._id))) return prev
        return [...prev, sent]
      })
      setDraft('')
      const socket = getSocket()
      if (socket) socket.emit('stopTyping', { receiverId: activeOtherId })
      refreshConversations()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gửi tin nhắn thất bại.')
    } finally {
      setSending(false)
    }
  }

  if (!currentUserId) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-[#EAECEF] bg-white px-6 py-16 text-center">
        <MessageSquare className="h-8 w-8 text-[#6B7280]" strokeWidth={1.5} />
        <h2 className="mt-4 text-base font-bold text-[#111111]">
          Đăng nhập để nhắn tin trực tiếp
        </h2>
        <p className="mt-1 max-w-sm text-sm text-[#6B7280]">
          Tin nhắn realtime giữa người mua và người bán yêu cầu xác thực tài khoản.
        </p>
        <Link
          to="/login"
          state={{ from: mode === 'seller' ? '/seller/messages' : '/messages' }}
          className="mt-5 rounded-xl bg-[#F06428] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#DC5218] transition-colors"
        >
          Đăng nhập ngay
        </Link>
      </div>
    )
  }

  return (
    <div className="grid h-[620px] grid-cols-1 overflow-hidden rounded-2xl border border-[#EAECEF] bg-white md:grid-cols-12">
      {/* Left Conversation List */}
      <aside className="flex flex-col border-b border-[#EAECEF] md:col-span-4 md:border-b-0 md:border-r">
        <div className="space-y-2.5 border-b border-[#EAECEF] p-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-semibold text-[#6B7280]">
              Hội thoại ({conversations.length})
            </span>
            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${
                socketConnected ? 'text-[#15803D]' : 'text-[#6B7280]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  socketConnected ? 'bg-[#15803D]' : 'bg-[#6B7280]'
                }`}
              />
              {socketConnected ? 'Trực tuyến' : 'Đang kết nối'}
            </span>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm người dùng hoặc sản phẩm..."
              className="w-full rounded-xl border border-[#EAECEF] bg-[#F8F9FA] py-2 pl-9 pr-3 text-sm focus:border-[#F06428] focus:bg-white focus:outline-none"
            />
          </div>

          {mode === 'seller' && (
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
          )}
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-[#EAECEF]">
          {loadingConvs ? (
            <p className="p-6 text-center text-xs text-[#6B7280]">Đang tải hội thoại...</p>
          ) : filteredConversations.length === 0 ? (
            <p className="p-6 text-center text-xs text-[#6B7280]">
              Chưa có cuộc trò chuyện nào.
            </p>
          ) : (
            filteredConversations.map((conv) => {
              const other = conv.otherParticipant
              const selected = other?._id === activeOtherId
              const initials = (other?.displayName || 'RM').slice(0, 2).toUpperCase()
              return (
                <button
                  key={conv._id}
                  type="button"
                  onClick={() => setActiveOtherId(other?._id || '')}
                  className={`flex w-full items-start gap-3 p-4 text-left transition-colors cursor-pointer ${
                    selected ? 'bg-[#FFF4EE]/60' : 'hover:bg-[#F8F9FA]'
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#111111] text-xs font-bold text-white">
                    {initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-bold text-[#111111]">
                        {other?.displayName || 'Người dùng'}
                      </span>
                      <span className="shrink-0 text-[11px] text-[#6B7280] tabular-nums">
                        {formatMsgTime(conv.lastMessage?.createdAt || conv.updatedAt)}
                      </span>
                    </div>
                    {conv.listing?.title && (
                      <p className="mt-0.5 truncate text-xs font-medium text-[#F06428]">
                        {conv.listing.title}
                      </p>
                    )}
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <p className="truncate text-xs text-[#6B7280]">
                        {conv.lastMessage?.message || 'Bắt đầu cuộc trò chuyện'}
                      </p>
                      {conv.unreadCount > 0 && (
                        <span className="shrink-0 rounded-full bg-[#F06428] px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              )
            })
          )}
        </div>
      </aside>

      {/* Right Chat Thread */}
      <section className="flex flex-col md:col-span-8">
        {!activeOtherId ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center text-[#6B7280]">
            <MessageSquare className="h-8 w-8" strokeWidth={1.5} />
            <p className="mt-3 text-sm font-medium text-[#111111]">
              Chọn một hội thoại để bắt đầu nhắn tin
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAECEF] px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-xs font-bold text-white">
                  {(activeConversation?.otherParticipant?.displayName || 'RM')
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#111111]">
                    {activeConversation?.otherParticipant?.displayName || 'Người dùng'}
                  </p>
                  <p className="text-xs text-[#6B7280]">
                    {typingUserId ? 'Đang nhập tin nhắn...' : 'Chat realtime trực tiếp'}
                  </p>
                </div>
              </div>

              {activeConversation?.listing && (
                <Link
                  to={`/product/${activeConversation.listing._id}`}
                  className="hidden items-center gap-2.5 rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-3 py-1.5 hover:border-[#111111] transition-colors sm:flex"
                >
                  <img
                    src={activeConversation.listing.image || '/iphone.png'}
                    alt=""
                    className="h-8 w-8 rounded-lg bg-white object-contain p-0.5"
                  />
                  <div className="leading-tight">
                    <p className="max-w-44 truncate text-xs font-semibold text-[#111111]">
                      {activeConversation.listing.title}
                    </p>
                    <p className="text-[11px] font-bold text-[#F06428] tabular-nums">
                      {formatVND(activeConversation.listing.price)}
                    </p>
                  </div>
                </Link>
              )}
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto bg-[#F8F9FA]/50 p-5">
              {loadingMsgs ? (
                <p className="text-center text-xs text-[#6B7280]">Đang tải tin nhắn...</p>
              ) : messages.length === 0 ? (
                <p className="text-center text-xs text-[#6B7280]">
                  Hãy gửi lời chào để bắt đầu trao đổi về sản phẩm.
                </p>
              ) : (
                messages.map((msg) => {
                  const isMine = String(msg.senderId) === String(currentUserId)
                  return (
                    <div
                      key={msg._id}
                      className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                          isMine
                            ? 'bg-[#111111] text-white'
                            : 'border border-[#EAECEF] bg-white text-[#111111]'
                        }`}
                      >
                        <p className="whitespace-pre-wrap break-words">{msg.message}</p>
                        <div
                          className={`mt-1 flex items-center justify-end gap-1 text-[10px] tabular-nums ${
                            isMine ? 'text-white/60' : 'text-[#6B7280]'
                          }`}
                        >
                          <span>{formatMsgTime(msg.createdAt)}</span>
                          {isMine && msg.isRead && <CheckCheck className="h-3 w-3 text-[#F06428]" />}
                        </div>
                      </div>
                    </div>
                  )
                })
              )}
              <div ref={bottomRef} />
            </div>

            {mode === 'seller' && (
              <div className="flex items-center gap-2 overflow-x-auto border-t border-[#EAECEF] bg-white px-4 py-2.5">
                {SELLER_QUICK_REPLIES.map((chip) => (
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
            )}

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
                onChange={(e) => handleTypingChange(e.target.value)}
                placeholder="Nhập tin nhắn..."
                className="flex-1 rounded-xl border border-[#EAECEF] bg-[#F8F9FA] px-4 py-2.5 text-sm text-[#111111] focus:border-[#F06428] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending || !draft.trim()}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#F06428] px-4 text-sm font-semibold text-white hover:bg-[#DC5218] disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" strokeWidth={2} />
                <span className="hidden sm:inline">Gửi</span>
              </button>
            </form>
          </>
        )}
      </section>
    </div>
  )
}
