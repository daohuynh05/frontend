# Remarket — Nền tảng Mua Bán & Tái Sinh Đồ Cũ (Frontend)

Ứng dụng web thương mại điện tử đồ cũ được thiết kế lại theo phong cách **tối giản hiện đại (Modern Minimalist)** — kết hợp **Trang Landing Page**, **Chợ Người mua (Buyer Marketplace)**, **Kênh Người Bán (Seller Center 6 phân hệ)** và **Chat Realtime (Socket.IO)**.

---

## Ảnh chụp giao diện thực tế

### 1. Trang Landing Page (`/`)
![Landing Page Remarket](./docs/screenshots/landing-page.png)

### 2. Chợ Người mua — Buyer Marketplace (`/marketplace`)
![Chợ sản phẩm Remarket](./docs/screenshots/marketplace.png)

### 3. Kênh Người Bán — Seller Center (`/seller`)
![Kênh Người Bán Remarket](./docs/screenshots/seller-dashboard.png)

---

## Tính năng chính

- **Landing Page (`/`):** Bố cục bất đối xứng tối giản, ảnh biên tập bo góc cutout `100k+ Người dùng tin chọn`, dải carousel nổi bật, lưới danh mục, tin đăng tuyển chọn, quy trình 3 bước và lời kêu gọi mở gian hàng.
- **Khu vực Người mua (`/marketplace`, `/product/:id`, `/favorites`, `/messages`, `/profile`):**
  - Tìm kiếm & lọc đa chiều (từ khóa, danh mục, tỉnh/thành, khoảng giá, sắp xếp) kết nối trực tiếp API Backend.
  - Xem chi tiết sản phẩm, gửi yêu cầu mua / trả giá (`POST /v1/orders`), lưu tin yêu thích và nhắn tin realtime đính kèm thẻ sản phẩm.
- **Kênh Người Bán — Seller Center (`/seller/*`):**
  - Bảo vệ bằng phân quyền RBAC (`SellerRouteGuard`): chặn khách chưa đăng nhập, tự động yêu cầu kích hoạt quyền `seller` đối với tài khoản `client`.
  - Đầy đủ 6 phân hệ nối trực tiếp MongoDB: **Tổng quan Dashboard**, **Quản lý sản phẩm & Đăng/Sửa tin**, **Quản lý đơn hàng / Yêu cầu mua**, **Tin nhắn realtime với khách**, **Đánh giá từ người mua**, và **Cài đặt gian hàng**.
- **Chat Realtime (Socket.IO):** Kết nối WebSocket xác thực JWT, đồng bộ 2 chiều giữa Người mua và Người bán, hỗ trợ trạng thái đang nhập (`typing`), đính kèm thẻ sản phẩm và đánh dấu đã đọc.

---

## Công nghệ sử dụng

- **Framework:** React 19, Vite 7, React Router v7
- **Styling & UI:** Tailwind CSS v4, Lucide React, Framer Motion, Sonner, font `Be Vietnam Pro`
- **Networking & Realtime:** Axios (tự động refresh token khi `410 GONE`), `socket.io-client`
- **Deploy & CI/CD:** Vercel (`vercel.json` SPA rewrite + security headers), GitHub Actions (`.github/workflows/ci-cd.yml`)

---

## Hướng dẫn chạy Local

### 1. Cài đặt dependencies
```bash
npm install
```

### 2. Cấu hình biến môi trường
Tạo file `.env` từ [.env.example](./.env.example):
```env
VITE_API_URL=http://localhost:8017/v1
VITE_API_ROOT=http://localhost:8017
```

### 3. Khởi chạy Development Server
```bash
npm run dev
```
Truy cập `http://localhost:5173`.

### 4. Tài khoản demo (sau khi chạy `npm run seed` ở Backend)
Mật khẩu chung: `Remarket@123`
- **Seller:** `seller@remarket.vn`
- **Buyer:** `buyer@remarket.vn`
- **Admin:** `admin@remarket.vn`

---

## Deploy lên Vercel

1. Import repository lên **Vercel** (Framework Preset: `Vite`, Build Command: `npm run build`, Output Directory: `dist`).
2. Thêm 2 biến môi trường trên Vercel:
   - `VITE_API_URL=https://<backend-domain>/v1`
   - `VITE_API_ROOT=https://<backend-domain>`
3. Repo đã cấu hình sẵn `vercel.json` để xử lý SPA routing và GitHub Actions CI/CD tự động kiểm tra build trên mọi PR/push.
