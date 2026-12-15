import React from 'react'
import { Link } from 'react-router-dom'
import RealtimeChatWorkspace from '../components/RealtimeChatWorkspace'

export default function ChatPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#111111]">
            Tin nhắn
          </h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Trao đổi trực tiếp realtime với người bán về tình trạng sản phẩm và lịch hẹn giao dịch.
          </p>
        </div>
        <Link
          to="/seller/messages"
          className="text-xs font-semibold text-[#F06428] hover:underline"
        >
          Chuyển sang tin nhắn Kênh Người Bán
        </Link>
      </div>

      <RealtimeChatWorkspace mode="buyer" />
    </div>
  )
}
