import { useEffect, useState } from 'react';

export default function NetworkStatus() {
  const [online, setOnline] = useState(true);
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
  if (!online) {
    return <div className="fixed bottom-0 left-0 right-0 bg-red-600 text-white text-center py-2 z-50">No internet connection</div>;
  }
  return null;
}
