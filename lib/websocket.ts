// /lib/websocket.ts - Real-time WebSocket Service

type EventCallback = (data: any) => void;

class WebSocketService {
  private listeners: Map<string, Set<EventCallback>> = new Map();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 3000;

  // Subscribe to events
  on(event: string, callback: EventCallback): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);

    // Return unsubscribe function
    return () => {
      const callbacks = this.listeners.get(event);
      if (callbacks) {
        callbacks.delete(callback);
        if (callbacks.size === 0) {
          this.listeners.delete(event);
        }
      }
    };
  }

  // Emit events to all subscribers
  emit(event: string, data?: any): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error(`Error in ${event} callback:`, error);
        }
      });
    }
  }

  // Broadcast to all listeners
  broadcast(data: any): void {
    this.listeners.forEach((callbacks) => {
      callbacks.forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error('Error in broadcast callback:', error);
        }
      });
    });
  }

  // Simulate real-time updates (for demo purposes)
  simulateUpdate(type: 'uy' | 'fuqaro' | 'ariza' | 'xabarnoma', action: string, data: any): void {
    this.emit(`${type}:${action}`, data);
    this.emit('update', { type, action, data, timestamp: new Date().toISOString() });
  }
}

export const wsService = new WebSocketService();

// Helper hook for React components
export function useWebSocket(event: string, callback: EventCallback) {
  if (typeof window === 'undefined') return;
  
  const unsubscribe = wsService.on(event, callback);
  
  // Cleanup on unmount
  if (typeof window !== 'undefined') {
    window.addEventListener('beforeunload', unsubscribe);
  }
  
  return unsubscribe;
}

// Event types for type safety
export const WS_EVENTS = {
  UY_CREATED: 'uy:created',
  UY_UPDATED: 'uy:updated',
  UY_DELETED: 'uy:deleted',
  FUQARO_CREATED: 'fuqaro:created',
  FUQARO_UPDATED: 'fuqaro:updated',
  FUQARO_DELETED: 'fuqaro:deleted',
  ARIZA_CREATED: 'ariza:created',
  ARIZA_UPDATED: 'ariza:updated',
  ARIZA_DELETED: 'ariza:deleted',
  XABARNOMA_NEW: 'xabarnoma:new',
  XABARNOMA_READ: 'xabarnoma:read',
  GLOBAL_UPDATE: 'update',
} as const;
