import React from 'react'
import { Link } from 'react-router-dom'
import BrandLogo from './ui/BrandLogo'

export default function Footer() {
  return (
    <footer className="border-t border-[#EAECEF] bg-white text-[#111111]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <BrandLogo size="lg" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#6B7280]">
              Nền tảng mua bán và trao đổi đồ cũ tối giản, minh bạch tại Việt Nam. Kết nối trực tiếp người cần bán và người cần mua một cách gọn gàng, an toàn.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                Khám phá
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#6B7280]">
                <li>
                  <Link to="/marketplace" className="hover:text-[#F06428] transition-colors">
                    Chợ sản phẩm
                  </Link>
                </li>
                <li>
                  <Link to="/marketplace?category=dien-thoai" className="hover:text-[#F06428] transition-colors">
                    Điện thoại & Laptop
                  </Link>
                </li>
                <li>
                  <Link to="/marketplace?category=noi-that" className="hover:text-[#F06428] transition-colors">
                    Nội thất & Gia dụng
                  </Link>
                </li>
                <li>
                  <Link to="/favorites" className="hover:text-[#F06428] transition-colors">
                    Tin đã lưu
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                Kênh Người Bán
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#6B7280]">
                <li>
                  <Link to="/seller" className="hover:text-[#F06428] transition-colors">
                    Tổng quan gian hàng
                  </Link>
                </li>
                <li>
                  <Link to="/seller/products/new" className="hover:text-[#F06428] transition-colors">
                    Đăng bán sản phẩm
                  </Link>
                </li>
                <li>
                  <Link to="/seller/orders" className="hover:text-[#F06428] transition-colors">
                    Quản lý yêu cầu mua
                  </Link>
                </li>
                <li>
                  <Link to="/seller/settings" className="hover:text-[#F06428] transition-colors">
                    Cài đặt gian hàng
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                Hỗ trợ
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#6B7280]">
                <li>
                  <a href="#how-it-works" className="hover:text-[#F06428] transition-colors">
                    Hướng dẫn giao dịch
                  </a>
                </li>
                <li>
                  <Link to="/messages" className="hover:text-[#F06428] transition-colors">
                    Trung tâm tin nhắn
                  </Link>
                </li>
                <li>
                  <Link to="/profile" className="hover:text-[#F06428] transition-colors">
                    Tài khoản của tôi
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#EAECEF] pt-6 text-xs text-[#6B7280] sm:flex-row">
          <p>© {new Date().getFullYear()} Remarket. Mọi quyền được bảo lưu.</p>
          <div className="flex items-center gap-6">
            <span>Điều khoản sử dụng</span>
            <span>Chính sách bảo mật</span>
            <span>Quy chế sàn</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
