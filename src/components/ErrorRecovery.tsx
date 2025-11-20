import React from 'react';

const ErrorRecovery: React.FC<{ error: string, onRetry: () => void }> = ({ error, onRetry }) => (
  <div className="p-4 bg-red-100 border border-red-400 rounded">
    <div className="text-red-700 font-bold mb-2">{error}</div>
    <button onClick={onRetry} className="px-4 py-2 bg-blue-600 text-white rounded mr-2">Retry</button>
    <button onClick={() => window.location.reload()} className="px-4 py-2 bg-gray-600 text-white rounded">Refresh Page</button>
    <div className="mt-2 text-sm">Check your connection. <a href="/troubleshooting" className="underline text-blue-700">Troubleshooting guide</a></div>
  </div>
);

export default ErrorRecovery;
