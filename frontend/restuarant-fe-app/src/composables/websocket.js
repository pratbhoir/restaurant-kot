import { ref, onMounted, onUnmounted } from 'vue'
import { webSocketService } from '@/services/websocket'

export function useWebSocket() {
  const isConnected = ref(false)
  const lastMessage = ref(null)

  const connect = () => {
    webSocketService.connect()
  }

  const disconnect = () => {
    webSocketService.disconnect()
  }

  const onMessage = (event, callback) => {
    webSocketService.on(event, callback)
  }

  const offMessage = (event, callback) => {
    webSocketService.off(event, callback)
  }

  const emit = (event, data) => {
    webSocketService.emit(event, data)
  }

  // Set up event listeners
  onMounted(() => {
    webSocketService.on('connected', () => {
      isConnected.value = true
    })

    webSocketService.on('disconnected', () => {
      isConnected.value = false
    })

    // Connect when composable is used
    connect()
  })

  onUnmounted(() => {
    disconnect()
  })

  return {
    isConnected,
    lastMessage,
    connect,
    disconnect,
    onMessage,
    offMessage,
    emit
  }
}