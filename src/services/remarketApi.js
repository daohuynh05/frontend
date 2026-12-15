import { apiClient } from './apiClient'
import { MARKETPLACE_PRODUCTS } from '../Data/marketplaceData'

export const mapBackendStatusToUi = (status) => {
  const map = {
    PUBLISHED: 'active',
    PENDING: 'pending',
    DRAFT: 'draft',
    HIDDEN: 'hidden',
    SOLD: 'sold',
  }
  return map[status] || status || 'active'
}

export const mapUiStatusToBackend = (status) => {
  const map = {
    active: 'PUBLISHED',
    pending: 'PENDING',
    draft: 'DRAFT',
    hidden: 'HIDDEN',
    sold: 'SOLD',
  }
  return map[status] || 'PUBLISHED'
}

export const normalizeListing = (item) => ({
  id: item._id || item.id,
  title: item.title,
  price: Number(item.price || 0),
  originalPrice: item.originalPrice ? Number(item.originalPrice) : null,
  category: item.categoryName || item.category || 'Khác',
  categoryId: item.categoryId || 'dien-thoai',
  condition: item.condition || 'Đã qua sử dụng',
  location: item.location || 'TP. Hồ Chí Minh',
  district: item.district || '',
  image: item.images?.[0] || item.image || '/iphone.png',
  gallery: item.images?.length ? item.images : [item.image || '/iphone.png'],
  postedAt: item.createdAt
    ? new Date(item.createdAt).toLocaleDateString('vi-VN')
    : item.postedAt || 'Hôm nay',
  createdAt: item.createdAt
    ? new Date(item.createdAt).toLocaleDateString('vi-VN')
    : '',
  views: item.views || 0,
  status: mapBackendStatusToUi(item.status),
  description: item.description || '',
  specs: item.specs || [],
  seller: item.seller
    ? {
        id: item.seller._id,
        name: item.seller.displayName || 'Người bán Remarket',
        avatar: (item.seller.displayName || 'RM').slice(0, 2).toUpperCase(),
        rating: 4.9,
        responseRate: '96%',
        soldCount: 24,
        location: item.seller.location || 'TP. Hồ Chí Minh',
        verified: Boolean(item.seller.verified),
      }
    : {
        id: 'seller',
        name: 'Minh Khôi Tech',
        avatar: 'MK',
        rating: 4.9,
        responseRate: '98%',
        soldCount: 64,
        location: 'TP. Hồ Chí Minh',
        verified: true,
      },
})

export const remarketApi = {
  // Auth
  async login({ email, password }) {
    const res = await apiClient.post('/users/login', { email, password })
    if (res.data?.accessToken) {
      localStorage.setItem('remarket_access_token', res.data.accessToken)
    }
    if (res.data?.user) {
      localStorage.setItem('remarket_user', JSON.stringify(res.data.user))
    }
    return res.data
  },

  async register({ username, email, password, displayName }) {
    const res = await apiClient.post('/users/register', {
      username,
      email,
      password,
      displayName: displayName || username,
    })
    return res.data
  },

  async logout() {
    try {
      await apiClient.delete('/users/logout')
    } finally {
      localStorage.removeItem('remarket_access_token')
      localStorage.removeItem('remarket_user')
    }
  },

  getStoredUser() {
    try {
      const raw = localStorage.getItem('remarket_user')
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  },

  async activateSeller(shopData = {}) {
    const res = await apiClient.post('/seller/activate', shopData)
    if (res.data?.accessToken) {
      localStorage.setItem('remarket_access_token', res.data.accessToken)
    }
    if (res.data?.user) {
      localStorage.setItem('remarket_user', JSON.stringify(res.data.user))
    }
    return res.data
  },

  // Public Marketplace Listings
  async getMarketplaceListings(params = {}) {
    try {
      const res = await apiClient.get('/listings/search', { params })
      if (Array.isArray(res.data)) {
        return { data: res.data.map(normalizeListing), source: 'api' }
      }
    } catch {
      // fallback only if backend is unreachable
    }
    return { data: MARKETPLACE_PRODUCTS, source: 'fallback' }
  },

  async getListingDetails(id) {
    try {
      const res = await apiClient.get(`/listings/${id}`)
      if (res.data?._id) {
        return { data: normalizeListing(res.data), source: 'api' }
      }
    } catch {
      // fallback if id is a static demo id
    }
    const local =
      MARKETPLACE_PRODUCTS.find((p) => String(p.id) === String(id)) ||
      MARKETPLACE_PRODUCTS[0]
    return { data: local, source: 'fallback' }
  },

  // Buyer Orders
  async createBuyOrder({ listingId, offerPrice, deliveryMethod, note }) {
    const res = await apiClient.post('/orders', {
      listingId,
      offerPrice: Number(offerPrice),
      deliveryMethod,
      note,
    })
    return res.data
  },

  // Seller Center — 100% Real Backend APIs (requires seller/admin JWT)
  async getSellerDashboard() {
    const res = await apiClient.get('/seller/dashboard')
    return res.data
  },

  async getSellerProducts() {
    const res = await apiClient.get('/listings/me')
    return Array.isArray(res.data) ? res.data.map(normalizeListing) : []
  },

  async createSellerProduct(payload) {
    const res = await apiClient.post('/listings', {
      title: payload.title,
      description: payload.description,
      price: Number(payload.price),
      categoryId: payload.categoryId,
      categoryName: payload.category,
      condition: payload.condition,
      location: payload.location,
      images: payload.image ? [payload.image] : [],
      status: mapUiStatusToBackend(payload.status),
    })
    return normalizeListing(res.data)
  },

  async updateSellerProduct(id, payload) {
    const res = await apiClient.put(`/listings/${id}`, {
      title: payload.title,
      description: payload.description,
      price: Number(payload.price),
      categoryId: payload.categoryId,
      categoryName: payload.category,
      condition: payload.condition,
      location: payload.location,
      images: payload.image ? [payload.image] : [],
      status: mapUiStatusToBackend(payload.status),
    })
    return normalizeListing(res.data)
  },

  async updateSellerProductStatus(id, uiStatus) {
    const res = await apiClient.patch(`/listings/${id}/status`, {
      status: mapUiStatusToBackend(uiStatus),
    })
    return normalizeListing(res.data)
  },

  async deleteSellerProduct(id) {
    const res = await apiClient.delete(`/listings/${id}`)
    return res.data
  },

  async getSellerOrders() {
    const res = await apiClient.get('/seller/orders')
    return Array.isArray(res.data)
      ? res.data.map((o) => ({
          ...o,
          id: o._id || o.id,
          code: o.orderCode || o._id,
          createdAt: o.createdAt
            ? new Date(o.createdAt).toLocaleString('vi-VN')
            : '',
        }))
      : []
  },

  async updateSellerOrderStatus(id, status) {
    const res = await apiClient.patch(`/seller/orders/${id}/status`, { status })
    return res.data
  },

  async getSellerReviews() {
    const res = await apiClient.get('/seller/reviews')
    return Array.isArray(res.data)
      ? res.data.map((r) => ({
          ...r,
          id: r._id || r.id,
          date: r.createdAt
            ? new Date(r.createdAt).toLocaleDateString('vi-VN')
            : '',
        }))
      : []
  },

  async replySellerReview(reviewId, reply) {
    const res = await apiClient.post(`/seller/reviews/${reviewId}/reply`, { reply })
    return res.data
  },

  async getSellerProfile() {
    const res = await apiClient.get('/seller/profile')
    return res.data
  },

  async updateSellerProfile(profile) {
    const res = await apiClient.put('/seller/profile', profile)
    return res.data
  },

  // Real-time Chat APIs
  async getConversations() {
    const res = await apiClient.get('/messages/conversations')
    return Array.isArray(res.data) ? res.data : []
  },

  async findOrCreateConversation({ receiverId, listingId }) {
    const res = await apiClient.post('/messages/find-or-create', {
      receiverId,
      listingId,
    })
    return res.data
  },

  async getMessages(otherUserId) {
    const res = await apiClient.get(`/messages/${otherUserId}`)
    return Array.isArray(res.data) ? res.data : []
  },

  async sendMessage({ receiverId, message, listingId }) {
    const res = await apiClient.post('/messages', {
      receiverId,
      message,
      listingId,
    })
    return res.data
  },

  async markConversationRead(otherUserId) {
    const res = await apiClient.patch(`/messages/read/${otherUserId}`)
    return res.data
  },
}
