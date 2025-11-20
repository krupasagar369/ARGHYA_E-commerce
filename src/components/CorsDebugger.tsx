import React, { useState } from 'react';

const CorsDebugger: React.FC = () => {
  const [result, setResult] = useState<any>(null);
  const [testing, setTesting] = useState(false);

  const testCors = async () => {
    setTesting(true);
    try {
      const res = await fetch('/api/health', {
        method: 'OPTIONS',
        headers: {
          'Origin': window.location.origin,
          'Access-Control-Request-Method': 'GET',
        },
      });
      setResult({ status: res.status, headers: Object.fromEntries(res.headers.entries()) });
    } catch (err: any) {
      setResult({ error: err.message });
    }
    setTesting(false);
  };

  return (
    <div className="p-4 border rounded bg-white">
      <button onClick={testCors} disabled={testing} className="px-4 py-2 bg-yellow-600 text-white rounded mb-2">
        {testing ? 'Testing...' : 'Test CORS'}
      </button>
      {result && (
        <div className="mt-2">
          {result.error ? (
            <div className="text-red-600">Error: {result.error}</div>
          ) : (
            <div>
              <div>Status: {result.status}</div>
              <div>Headers:</div>
              <pre className="bg-gray-100 p-2 rounded text-xs">{JSON.stringify(result.headers, null, 2)}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CorsDebugger;
