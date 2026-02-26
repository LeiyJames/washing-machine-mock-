import { ref } from 'vue';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
}

const notifications = ref<Notification[]>([
  {
    id: 'n1',
    title: 'Cycle Complete',
    message: 'Washer 2 has finished your washing cycle.',
    type: 'success',
    timestamp: new Date().toISOString(),
    read: false,
  },
  {
    id: 'n2',
    title: 'Machine Available',
    message: 'Dryer 1 is now available.',
    type: 'info',
    timestamp: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
    read: true,
  }
]);

export function useNotifications() {
  const addNotification = (title: string, message: string, type: Notification['type'] = 'info') => {
    const newNotice: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      message,
      type,
      timestamp: new Date().toISOString(),
      read: false,
    };
    notifications.value.unshift(newNotice);
    
    // Simulate a push notification if browser supports it
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body: message });
    }
  };

  const markAsRead = (id: string) => {
    const notice = notifications.value.find(n => n.id === id);
    if (notice) {
      notice.read = true;
    }
  };

  const requestPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        addNotification('Push Notifications Enabled', 'You will now receive real-time updates for your laundry.', 'success');
      }
    }
  };

  return {
    notifications,
    addNotification,
    markAsRead,
    requestPermission,
  };
}
