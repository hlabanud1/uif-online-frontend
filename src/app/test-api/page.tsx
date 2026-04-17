'use client';

import { useState } from 'react';

export default function TestAPIPage() {
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');

  const testDirect = async () => {
    try {
      const response = await fetch('http://localhost:8055/uif-online/captcha/generate');
      const data = await response.json();
      setResult(JSON.stringify(data, null, 2));
      setError('');
    } catch (err: any) {
      setError(err.message);
      setResult('');
    }
  };

  const testWithEnv = async () => {
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'NOT SET';
    try {
      const response = await fetch(`${baseUrl}/captcha/generate`);
      const data = await response.json();
      setResult(JSON.stringify(data, null, 2));
      setError('');
    } catch (err: any) {
      setError(err.message);
      setResult('');
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">API Test Page</h1>

      <div className="mb-4">
        <p className="mb-2">
          <strong>NEXT_PUBLIC_API_BASE_URL:</strong> {process.env.NEXT_PUBLIC_API_BASE_URL || 'NOT SET'}
        </p>
        <p className="mb-2">
          <strong>NEXT_PUBLIC_API_URL:</strong> {process.env.NEXT_PUBLIC_API_URL || 'NOT SET'}
        </p>
      </div>

      <div className="flex gap-4 mb-4">
        <button
          onClick={testDirect}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Test Direct URL
        </button>
        <button
          onClick={testWithEnv}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Test With Env Var
        </button>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          <strong>Error:</strong> {error}
        </div>
      )}

      {result && (
        <div className="p-4 bg-gray-100 rounded">
          <pre className="text-xs overflow-auto">{result}</pre>
        </div>
      )}
    </div>
  );
}
