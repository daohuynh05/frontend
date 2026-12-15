import React from 'react'
import RealtimeChatWorkspace from '../../components/RealtimeChatWorkspace'

export default function SellerMessages() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#111111]">
          Tin nhắn với khách
        </h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Phản hồi realtime thắc mắc và thương lượng giá kèm ngữ cảnh sản phẩm.
        </p>
      </div>

      <RealtimeChatWorkspace mode="seller" />
    </div>
  )
}
