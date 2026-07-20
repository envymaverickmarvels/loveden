import { create } from 'zustand';
import { WebSocketState } from '../types/store.types.ts';

export const useWebSocketStore = create<WebSocketState>((set, get) => ({
  socket: null,
  isConnected: false,
  isConnecting: false,
  reconnectAttempts: 0,
  maxReconnectAttempts: 5,

  connect: (url) => {
    if (get().isConnecting || get().isConnected) return;

    set({ isConnecting: true });

    const socket = new WebSocket(url);

    socket.onopen = () => {
      set({
        socket,
        isConnected: true,
        isConnecting: false,
        reconnectAttempts: 0
      });
      console.log('WebSocket connected');
    };

    socket.onclose = () => {
      set({
        socket: null,
        isConnected: false,
        isConnecting: false
      });
      console.log('WebSocket disconnected');

      // Attempt reconnection
      const { reconnectAttempts, maxReconnectAttempts } = get();
      if (reconnectAttempts < maxReconnectAttempts) {
        set({ reconnectAttempts: reconnectAttempts + 1 });
        // Try to reconnect after a delay
        setTimeout(() => {
          get().connect(url);
        }, 3000 * Math.pow(2, reconnectAttempts)); // Exponential backoff
      }
    };

    socket.onerror = (error) => {
      console.error('WebSocket error:', error);
      socket.close();
    };

    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        // Handle incoming messages - in a real app, you'd dispatch to appropriate stores
        console.log('WebSocket message received:', data);
      } catch (error) {
        console.error('Failed to parse WebSocket message:', error);
      }
    };
  },

  disconnect: () => {
    const { socket } = get();
    if (socket) {
      socket.close();
    }
    set({
      socket: null,
      isConnected: false,
      isConnecting: false,
      reconnectAttempts: 0
    });
  },

  sendMessage: (event, data) => {
    const { socket, isConnected } = get();
    if (socket && isConnected) {
      socket.send(JSON.stringify({ event, data }));
    }
  },

  onMessage: (event, callback) => {
    // In a more sophisticated implementation, you'd maintain event listeners
    // For simplicity, we're handling all messages in the onmessage handler above
    console.log(`Listener for ${event} registered (simplified implementation)`);
  },

  offMessage: (event, callback) => {
    console.log(`Listener for ${event} removed (simplified implementation)`);
  }
}));