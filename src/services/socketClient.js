import { io } from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_API_ROOT || 'http://localhost:8017'

let socketInstance = null

export function getSocket() {
  const token = localStorage.getItem('remarket_access_token')
  if (!token) return null

  if (socketInstance && socketInstance.connected) {
    return socketInstance
  }

  if (socketInstance) {
    socketInstance.auth = { token }
    socketInstance.connect()
    return socketInstance
  }

  socketInstance = io(SOCKET_URL, {
    auth: { token },
    withCredentials: true,
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: 5,
  })

  return socketInstance
}

export function disconnectSocket() {
  if (socketInstance) {
    socketInstance.disconnect()
    socketInstance = null
  }
}
