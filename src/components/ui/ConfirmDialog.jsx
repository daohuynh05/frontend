import React, { useEffect, useId, useRef } from 'react'
import { X } from 'lucide-react'

export default function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Xác nhận',
  cancelLabel = 'Hủy',
  tone = 'danger',
  onConfirm,
  onClose,
}) {
  const dialogRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const handleBackdropClick = (e) => {
    const dialog = dialogRef.current
    if (!dialog) return
    const rect = dialog.getBoundingClientRect()
    const outside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    if (outside) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={handleBackdropClick}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-[#EAECEF] bg-white p-0 text-[#111111] card-elevated"
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h1 id={titleId} className="text-lg font-bold tracking-tight text-[#111111]">
            {title}
          </h1>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#F8F9FA] hover:text-[#111111] transition-colors cursor-pointer"
            aria-label="Đóng"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
        {description && (
          <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">{description}</p>
        )}
        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            autoFocus
            onClick={onClose}
            className="rounded-xl border border-[#EAECEF] bg-white px-4 py-2.5 text-sm font-semibold text-[#111111] hover:bg-[#F8F9FA] transition-colors cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm()
              onClose()
            }}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer ${
              tone === 'danger'
                ? 'bg-[#DC2626] hover:bg-[#B91C1C]'
                : 'bg-[#F06428] hover:bg-[#DC5218]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  )
}
