// Mock WebSocket service for development
class WebSocketService {
    constructor() {
      this.socket = null
      this.isConnected = false
      this.eventCallbacks = new Map()
    }
  
    connect() {
      console.log('WebSocket connected (mock)')
      this.isConnected = true
      this.emitEvent('connected', null)
    }
  
    disconnect() {
      console.log('WebSocket disconnected (mock)')
      this.isConnected = false
      this.emitEvent('disconnected', null)
    }
  
    on(event, callback) {
      if (!this.eventCallbacks.has(event)) {
        this.eventCallbacks.set(event, [])
      }
      this.eventCallbacks.get(event).push(callback)
    }
  
    off(event, callback) {
      if (this.eventCallbacks.has(event)) {
        const callbacks = this.eventCallbacks.get(event)
        const index = callbacks.indexOf(callback)
        if (index > -1) {
          callbacks.splice(index, 1)
        }
      }
    }
  
    emitEvent(event, data) {
      if (this.eventCallbacks.has(event)) {
        this.eventCallbacks.get(event).forEach(callback => {
          try {
            callback(data)
          } catch (error) {
            console.error(`Error in WebSocket callback for ${event}:`, error)
          }
        })
      }
    }
  
    emit(event, data) {
      console.log('WebSocket emit (mock):', event, data)
    }
  }
  
  // Create singleton instance
  export const webSocketService = new WebSocketService()