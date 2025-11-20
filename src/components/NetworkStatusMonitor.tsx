import React, { useEffect, useState } from 'react';

const NetworkStatusMonitor: React.FC = () => {
  const [online, setOnline] = useState(true);
  const [queue, setQueue] = useState<any[]>([]);

  useEffect(() => {
    const updateStatus = () => setOnline(window.navigator.onLine);
    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);
    updateStatus();
    return () => {
      window.removeEventListener('online', updateStatus);
      window.removeEventListener('offline', updateStatus);
    };
  }, []);

  useEffect(() => {
    if (online && queue.length > 0) {
      // Retry queued requests (pseudo-code)
      queue.forEach(req => req.retry());
      setQueue([]);
    }
  }, [online, queue]);

  if (!online) {
    return <div className="fixed bottom-0 left-0 right-0 bg-red-600 text-white text-center py-2 z-50">You are offline</div>;
  }
  return null;
};

export default NetworkStatusMonitor;
