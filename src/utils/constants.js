const apiRoot =
  import.meta.env.VITE_API_ROOT ||
  (import.meta.env.DEV ? 'http://localhost:8017' : 'https://api.remarket.vn')

export const API_ROOT = apiRoot

export const DEFAULT_PAGE = 1
export const DEFAULT_ITEMS_PER_PAGE = 12

export const CARD_MEMBER_ACTIONS = {
  ADD: 'ADD',
  REMOVE: 'REMOVE',
}
