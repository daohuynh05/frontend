// Mock service layer for Seller Center (aligned with future beremarket API contract)
// Future endpoints:
// - GET /v1/seller/dashboard
// - GET/POST/PUT/DELETE /v1/listings & PATCH /v1/listings/:id/status
// - GET /v1/seller/orders & PATCH /v1/seller/orders/:id/status
// - GET/POST /v1/messages
// - GET /v1/seller/reviews & POST /v1/reviews/:id/reply
// - GET/PUT /v1/seller/profile

const STORAGE_KEYS = {
  PRODUCTS: 'remarket_seller_products_v1',
  ORDERS: 'remarket_seller_orders_v1',
  MESSAGES: 'remarket_seller_messages_v1',
  REVIEWS: 'remarket_seller_reviews_v1',
  SETTINGS: 'remarket_seller_settings_v1',
}

const DEFAULT_PRODUCTS = [
  {
    id: 'sp-101',
    title: 'iPhone 14 Pro 256GB Quốc tế — Pin 92%',
    category: 'Điện thoại',
    price: 16800000,
    condition: 'Như mới 98%',
    location: 'Quận 3, TP. Hồ Chí Minh',
    status: 'active', // active | pending | draft | hidden | sold
    views: 312,
    favorites: 24,
    createdAt: '2026-12-13',
    image: '/iphone.png',
    description: 'Máy cá nhân dùng kỹ, nguyên zin chưa sửa chữa, kèm hộp và cáp sạc.',
  },
  {
    id: 'sp-102',
    title: 'Laptop Dell XPS 13 9315 Core i7 / 16GB / 512GB',
    category: 'Laptop & PC',
    price: 21500000,
    condition: 'Như mới 99%',
    location: 'Quận 3, TP. Hồ Chí Minh',
    status: 'active',
    views: 245,
    favorites: 19,
    createdAt: '2026-12-12',
    image: '/laptop.jpg',
    description: 'Máy mỏng nhẹ, ngoại hình đẹp, pin còn tốt trên 6 tiếng sử dụng văn phòng.',
  },
  {
    id: 'sp-103',
    title: 'Loa Bluetooth JBL Charge 4 chính hãng',
    category: 'Máy ảnh & Âm thanh',
    price: 1850000,
    condition: 'Tốt 95%',
    location: 'Phú Nhuận, TP. Hồ Chí Minh',
    status: 'pending',
    views: 84,
    favorites: 6,
    createdAt: '2026-12-14',
    image: '/loa.png',
    description: 'Âm bass chắc, chống nước IPX7, ít sử dụng.',
  },
  {
    id: 'sp-104',
    title: 'Đồng hồ Casio G-Shock GA-2100 fullbox',
    category: 'Thời trang',
    price: 2150000,
    condition: 'Như mới 98%',
    location: 'Quận 1, TP. Hồ Chí Minh',
    status: 'sold',
    views: 198,
    favorites: 15,
    createdAt: '2026-12-08',
    image: '/donghong.png',
    description: 'Bản mặt bát giác đen nhám, đầy đủ hộp thiếc và thẻ bảo hành.',
  },
  {
    id: 'sp-105',
    title: 'Tai nghe chống ồn Sony WH-1000XM4',
    category: 'Máy ảnh & Âm thanh',
    price: 3900000,
    condition: 'Tốt 94%',
    location: 'Quận 3, TP. Hồ Chí Minh',
    status: 'draft',
    views: 0,
    favorites: 0,
    createdAt: '2026-12-15',
    image: '/tainghe.png',
    description: 'Đang chụp thêm ảnh chi tiết hộp đựng và đệm tai trước khi đăng bán.',
  },
  {
    id: 'sp-106',
    title: 'iPad Air 5 M1 64GB Wifi kèm bao da',
    category: 'Phụ kiện số',
    price: 10200000,
    condition: 'Như mới 98%',
    location: 'Quận 3, TP. Hồ Chí Minh',
    status: 'hidden',
    views: 141,
    favorites: 11,
    createdAt: '2026-12-05',
    image: '/ipad.png',
    description: 'Tạm ẩn do có khách hẹn xem máy cuối tuần.',
  },
]

const DEFAULT_ORDERS = [
  {
    id: 'ORD-261215-01',
    buyerName: 'Nguyễn Gia Bảo',
    buyerPhone: '0908 412 889',
    productId: 'sp-101',
    productTitle: 'iPhone 14 Pro 256GB Quốc tế — Pin 92%',
    productImage: '/iphone.png',
    listedPrice: 16800000,
    offerPrice: 16300000,
    deliveryMethod: 'Gặp trực tiếp tại Quận 3',
    note: 'Mình muốn hẹn xem máy lúc 18h tối nay, nếu đúng tình trạng mình chốt ngay.',
    status: 'pending', // pending | negotiating | completed | cancelled
    createdAt: '15/12/2026 14:20',
  },
  {
    id: 'ORD-261214-08',
    buyerName: 'Phạm Thùy Linh',
    buyerPhone: '0932 771 204',
    productId: 'sp-102',
    productTitle: 'Laptop Dell XPS 13 9315 Core i7 / 16GB / 512GB',
    productImage: '/laptop.jpg',
    listedPrice: 21500000,
    offerPrice: 21000000,
    deliveryMethod: 'Giao hàng nội thành COD',
    note: 'Shop gói chống sốc kỹ giúp mình nhé.',
    status: 'negotiating',
    createdAt: '14/12/2026 19:05',
  },
  {
    id: 'ORD-261210-03',
    buyerName: 'Lê Minh Tuấn',
    buyerPhone: '0979 550 112',
    productId: 'sp-104',
    productTitle: 'Đồng hồ Casio G-Shock GA-2100 fullbox',
    productImage: '/donghong.png',
    listedPrice: 2150000,
    offerPrice: 2150000,
    deliveryMethod: 'Gặp trực tiếp tại Quận 1',
    note: 'Đã nhận hàng và thanh toán chuyển khoản.',
    status: 'completed',
    createdAt: '10/12/2026 11:30',
  },
  {
    id: 'ORD-261209-02',
    buyerName: 'Võ Quốc Huy',
    buyerPhone: '0914 238 665',
    productId: 'sp-103',
    productTitle: 'Loa Bluetooth JBL Charge 4 chính hãng',
    productImage: '/loa.png',
    listedPrice: 1850000,
    offerPrice: 1500000,
    deliveryMethod: 'Giao hàng tiết kiệm',
    note: 'Người mua đổi ý do tìm được bản Charge 5.',
    status: 'cancelled',
    createdAt: '09/12/2026 16:45',
  },
]

const DEFAULT_MESSAGES = [
  {
    id: 'conv-1',
    buyerName: 'Nguyễn Gia Bảo',
    buyerAvatar: 'GB',
    unreadCount: 2,
    lastTime: '5 phút trước',
    product: {
      id: 'sp-101',
      title: 'iPhone 14 Pro 256GB Quốc tế',
      price: 16800000,
      image: '/iphone.png',
    },
    messages: [
      { id: 'm1', sender: 'buyer', text: 'Chào shop, máy iPhone 14 Pro còn không ạ?', time: '14:15' },
      { id: 'm2', sender: 'seller', text: 'Chào bạn, máy vẫn còn nhé. Pin 92% nguyên bản chưa mở máy.', time: '14:17' },
      { id: 'm3', sender: 'buyer', text: 'Mình gửi đề nghị 16tr3, chiều 18h mình ghé Quận 3 xem trực tiếp được không?', time: '14:20' },
      { id: 'm4', sender: 'buyer', text: 'Cho mình xin địa chỉ quán cà phê gần chỗ shop nhé.', time: '14:21' },
    ],
  },
  {
    id: 'conv-2',
    buyerName: 'Phạm Thùy Linh',
    buyerAvatar: 'TL',
    unreadCount: 0,
    lastTime: '2 giờ trước',
    product: {
      id: 'sp-102',
      title: 'Laptop Dell XPS 13 9315 Core i7',
      price: 21500000,
      image: '/laptop.jpg',
    },
    messages: [
      { id: 'm1', sender: 'buyer', text: 'Dell XPS 13 còn sạc zin theo máy không shop?', time: '11:02' },
      { id: 'm2', sender: 'seller', text: 'Dạ còn đủ sạc Type-C 45W chính hãng Dell và túi chống sốc ạ.', time: '11:05' },
      { id: 'm3', sender: 'buyer', text: 'Vậy mình chốt giá 21 triệu giao nội thành nhé!', time: '11:10' },
    ],
  },
  {
    id: 'conv-3',
    buyerName: 'Đặng Hoàng Sơn',
    buyerAvatar: 'HS',
    unreadCount: 1,
    lastTime: 'Hôm qua',
    product: {
      id: 'sp-103',
      title: 'Loa Bluetooth JBL Charge 4',
      price: 1850000,
      image: '/loa.png',
    },
    messages: [
      { id: 'm1', sender: 'buyer', text: 'Loa này pin còn nghe được khoảng mấy tiếng vậy bạn?', time: '20:40' },
    ],
  },
]

const DEFAULT_REVIEWS = [
  {
    id: 'rev-1',
    buyerName: 'Lê Minh Tuấn',
    rating: 5,
    date: '10/12/2026',
    productTitle: 'Đồng hồ Casio G-Shock GA-2100 fullbox',
    comment: 'Đồng hồ đúng như mô tả, còn rất mới. Chủ shop nhiệt tình, giao dịch nhanh gọn.',
    reply: 'Cảm ơn Tuấn đã tin tưởng ủng hộ Minh Khôi Tech nhé!',
  },
  {
    id: 'rev-2',
    buyerName: 'Trần Ngọc Diệp',
    rating: 5,
    date: '04/12/2026',
    productTitle: 'Tai nghe AirPods Pro 2 USB-C',
    comment: 'Kiểm tra serial chính hãng, đóng gói cẩn thận, phản hồi tin nhắn cực nhanh.',
    reply: '',
  },
  {
    id: 'rev-3',
    buyerName: 'Bùi Thanh Phong',
    rating: 4,
    date: '28/11/2026',
    productTitle: 'Bàn phím cơ Keychron K2',
    comment: 'Phím gõ ngon, chỉ hơi trầy nhẹ ở cạnh dưới nhưng không ảnh hưởng sử dụng.',
    reply: '',
  },
]

const DEFAULT_SETTINGS = {
  shopName: 'Minh Khôi Tech',
  tagline: 'Chuyên đồ công nghệ lướt nguyên bản — Bao test minh bạch',
  phone: '0909 882 341',
  email: 'minhkhoi.tech@remarket.vn',
  city: 'TP. Hồ Chí Minh',
  address: '142 Võ Văn Tần, Phường 6, Quận 3',
  responseHours: '08:30 – 21:30 (Thứ 2 – Chủ nhật)',
  meetupEnabled: true,
  codEnabled: true,
  returnPolicy: 'Bao test trực tiếp khi nhận hàng và hỗ trợ đổi trả trong 7 ngày nếu phát sinh lỗi kỹ thuật.',
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore storage quota errors in mock mode
  }
}

export const sellerService = {
  // Products
  getProducts() {
    return readStorage(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS)
  },
  getProductById(id) {
    return this.getProducts().find((p) => p.id === id) || null
  },
  saveProduct(product) {
    const list = this.getProducts()
    if (product.id) {
      const updated = list.map((item) => (item.id === product.id ? { ...item, ...product } : item))
      writeStorage(STORAGE_KEYS.PRODUCTS, updated)
      return updated
    }
    const newItem = {
      ...product,
      id: `sp-${Date.now().toString().slice(-5)}`,
      views: 0,
      favorites: 0,
      createdAt: new Date().toISOString().slice(0, 10),
    }
    const updated = [newItem, ...list]
    writeStorage(STORAGE_KEYS.PRODUCTS, updated)
    return updated
  },
  updateProductStatus(id, status) {
    const updated = this.getProducts().map((item) => (item.id === id ? { ...item, status } : item))
    writeStorage(STORAGE_KEYS.PRODUCTS, updated)
    return updated
  },
  deleteProduct(id) {
    const updated = this.getProducts().filter((item) => item.id !== id)
    writeStorage(STORAGE_KEYS.PRODUCTS, updated)
    return updated
  },

  // Orders / Buy Requests
  getOrders() {
    return readStorage(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS)
  },
  updateOrderStatus(id, status) {
    const updated = this.getOrders().map((order) => (order.id === id ? { ...order, status } : order))
    writeStorage(STORAGE_KEYS.ORDERS, updated)
    return updated
  },

  // Messages
  getConversations() {
    return readStorage(STORAGE_KEYS.MESSAGES, DEFAULT_MESSAGES)
  },
  markConversationRead(convId) {
    const updated = this.getConversations().map((c) => (c.id === convId ? { ...c, unreadCount: 0 } : c))
    writeStorage(STORAGE_KEYS.MESSAGES, updated)
    return updated
  },
  sendMessage(convId, text) {
    const now = new Date()
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    const updated = this.getConversations().map((c) =>
      c.id === convId
        ? {
            ...c,
            unreadCount: 0,
            lastTime: 'Vừa xong',
            messages: [...c.messages, { id: `m-${Date.now()}`, sender: 'seller', text, time }],
          }
        : c
    )
    writeStorage(STORAGE_KEYS.MESSAGES, updated)
    return updated
  },

  // Reviews
  getReviews() {
    return readStorage(STORAGE_KEYS.REVIEWS, DEFAULT_REVIEWS)
  },
  replyReview(reviewId, reply) {
    const updated = this.getReviews().map((r) => (r.id === reviewId ? { ...r, reply } : r))
    writeStorage(STORAGE_KEYS.REVIEWS, updated)
    return updated
  },

  // Shop Settings
  getSettings() {
    return readStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS)
  },
  saveSettings(settings) {
    writeStorage(STORAGE_KEYS.SETTINGS, settings)
    return settings
  },

  // Dashboard Metrics
  getDashboardData() {
    const products = this.getProducts()
    const orders = this.getOrders()
    const reviews = this.getReviews()

    const completedRevenue = orders
      .filter((o) => o.status === 'completed')
      .reduce((sum, o) => sum + o.offerPrice, 0)

    const avgRating =
      reviews.length > 0
        ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
        : '5.0'

    return {
      kpis: {
        monthlyRevenue: completedRevenue + 24500000, // combined with prior settled sales this month
        pendingOrders: orders.filter((o) => o.status === 'pending' || o.status === 'negotiating').length,
        activeListings: products.filter((p) => p.status === 'active').length,
        totalViews: products.reduce((sum, p) => sum + (p.views || 0), 0),
        avgRating,
        reviewCount: reviews.length,
      },
      weeklyChart: [
        { day: 'T2', views: 112, revenue: 3.2 },
        { day: 'T3', views: 148, revenue: 5.1 },
        { day: 'T4', views: 129, revenue: 2.8 },
        { day: 'T5', views: 186, revenue: 6.4 },
        { day: 'T6', views: 214, revenue: 8.9 },
        { day: 'T7', views: 265, revenue: 11.2 },
        { day: 'CN', views: 192, revenue: 7.5 },
      ],
    }
  },
}
