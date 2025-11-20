import React, { useState } from 'react';
import apiClient from '../utils/api';

const endpoints = [
  '/api/health',
  '/api/products',
  '/api/auth/login',
];

const ConnectionTester: React.FC = () => {
  const [results, setResults] = useState<any[]>([]);
  const [testing, setTesting] = useState(false);

  const testConnection = async () => {
    setTesting(true);
    const newResults = [];
    for (const endpoint of endpoints) {
      const start = performance.now();
      try {
        await apiClient.get(endpoint);
        const latency = Math.round(performance.now() - start);
        newResults.push({ endpoint, status: 'success', latency });
      } catch (err: any) {
        const latency = Math.round(performance.now() - start);
        newResults.push({ endpoint, status: 'error', latency, error: err.message });
      }
    }
    setResults(newResults);
    setTesting(false);
  };

  const getStatusColor = (status: string) => {
    if (status === 'success') return 'bg-green-500';
    if (status === 'error') return 'bg-red-500';
    return 'bg-gray-400';
  };

  const getSuggestion = (error: string) => {
    if (error.includes('CORS')) return 'Check backend CORS configuration.';
    if (error.includes('Network Error')) return 'Is backend running? Check firewall and server address.';
    if (error.includes('timeout')) return 'Backend may be slow or unreachable.';
    return 'See troubleshooting guide.';
  };

  return (
    <div className="p-4 border rounded shadow bg-white">
      <button onClick={testConnection} disabled={testing} className="px-4 py-2 bg-blue-600 text-white rounded mb-4">
        {testing ? 'Testing...' : 'Test Backend Connection'}
      </button>
      <ul>
        {results.map((r, i) => (
          <li key={i} className="flex items-center mb-2">
            <span className={`inline-block w-3 h-3 rounded-full mr-2 ${getStatusColor(r.status)}`}></span>
            <span className="font-mono mr-2">{r.endpoint}</span>
            <span className="mr-2">{r.latency}ms</span>
            {r.status === 'error' && (
              <span className="text-red-600 mr-2">{r.error}</span>
            )}
            {r.status === 'error' && (
              <span className="text-xs text-yellow-700">{getSuggestion(r.error)}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ConnectionTester;
