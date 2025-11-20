import React, { useEffect, useState } from 'react';
import apiClient from '../utils/api';

const DebugPanel: React.FC = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    setToken(localStorage.getItem('token'));
    // Listen for API logs (pseudo-code, replace with your logger)
    window.addEventListener('api-log', (e: any) => {
      setLogs(l => [...l, e.detail]);
    });
  }, []);

  const exportLogs = () => {
    const blob = new Blob([JSON.stringify(logs, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'api-logs.json';
    a.click();
  };

  return (
    <div className="fixed bottom-0 right-0 w-96 h-96 bg-gray-900 text-white p-4 overflow-auto z-50">
      <h2 className="text-lg font-bold mb-2">Debug Panel (Dev Only)</h2>
      <div className="mb-2">Token: <span className="break-all">{token}</span></div>
      <button onClick={exportLogs} className="mb-2 px-2 py-1 bg-blue-600 rounded">Export Logs</button>
      <div className="mb-2">CORS: <span className="text-yellow-400">Check browser console for CORS errors</span></div>
      <ul>
        {logs.map((log, i) => (
          <li key={i} className={`mb-1 ${log.status === 'success' ? 'text-green-400' : log.status === 'error' ? 'text-red-400' : 'text-yellow-400'}`}>
            <span className="font-mono">{log.method} {log.url}</span> <span>{log.status}</span> <span>{log.latency}ms</span>
            {log.error && <span className="ml-2">{log.error}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DebugPanel;
