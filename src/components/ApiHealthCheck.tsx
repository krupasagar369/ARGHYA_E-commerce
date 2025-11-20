import React, { useEffect, useState } from 'react';
import apiClient from '../utils/api';

const ApiHealthCheck: React.FC = () => {
  const [status, setStatus] = useState<'ok' | 'slow' | 'fail'>('ok');
  const [latency, setLatency] = useState(0);
  const [lastSuccess, setLastSuccess] = useState<Date | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    const ping = async () => {
      const start = performance.now();
      try {
        await apiClient.get('/api/health');
        const ms = Math.round(performance.now() - start);
        setLatency(ms);
        setStatus(ms > 1000 ? 'slow' : 'ok');
        setLastSuccess(new Date());
      } catch {
        setStatus('fail');
      }
    };
    ping();
    interval = setInterval(ping, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2">
      <span className={`w-3 h-3 rounded-full ${status === 'ok' ? 'bg-green-500' : status === 'slow' ? 'bg-yellow-500' : 'bg-red-500'}`}></span>
      <span>API: {status === 'ok' ? 'Healthy' : status === 'slow' ? 'Slow' : 'Unreachable'}</span>
      <span className="text-xs">{latency}ms</span>
      {lastSuccess && <span className="text-xs">Last OK: {lastSuccess.toLocaleTimeString()}</span>}
    </div>
  );
};

export default ApiHealthCheck;
