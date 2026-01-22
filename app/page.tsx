'use client';

import { useState } from 'react';
import TokenInput from '@/components/TokenInput';
import LoadingState from '@/components/LoadingState';
import TrustScore from '@/components/TrustScore';
import ResultsCard from '@/components/ResultsCard';
import { EthosUser } from '@/lib/ethos';

interface ScanResult {
  trustScore: number;
  totalWallets: number;
  ethosUsers: EthosUser[];
  stats: {
    totalUsers: number;
    totalPositiveReviews: number;
    totalVouches: number;
  };
  message?: string;
}

export default function Home() {
  const [tokenAddress, setTokenAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleScan = async () => {
    if (!tokenAddress) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tokenAddress }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to scan token');
      }

      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Ethos Token Scanner
          </h1>
          <p className="text-gray-600 text-lg">
            Discover Ethos-verified wallets interacting with any Ethereum token
          </p>
        </div>

        {/* Input */}
        <div className="flex justify-center mb-12">
          <TokenInput
            value={tokenAddress}
            onChange={setTokenAddress}
            onScan={handleScan}
            isLoading={isLoading}
          />
        </div>

        {/* Loading State */}
        {isLoading && <LoadingState />}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
            <div className="flex items-start gap-3">
              <span className="text-red-600 text-xl">⚠</span>
              <div>
                <h3 className="font-semibold text-red-900 mb-1">Error</h3>
                <p className="text-red-700">{error}</p>
                <button
                  onClick={handleScan}
                  className="mt-3 text-sm text-red-600 hover:text-red-700 font-medium underline"
                >
                  Try again
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {result && !isLoading && (
          <div>
            {/* Trust Score Summary */}
            <TrustScore
              trustScore={result.trustScore}
              totalWallets={result.totalWallets}
              ethosUserCount={result.ethosUsers.length}
              stats={result.stats}
            />

            {/* Message */}
            {result.message && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
                <p className="text-yellow-800">{result.message}</p>
              </div>
            )}

            {/* Ethos Users List */}
            {result.ethosUsers.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Ethos-Verified Wallets ({result.ethosUsers.length})
                </h2>
                <div className="grid gap-4">
                  {result.ethosUsers.map((user) => (
                    <ResultsCard key={user.id} user={user} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
          <p>Built for Ethos Vibeathon</p>
          <p className="mt-1">Scanning recent blockchain activity (last 10,000 blocks)</p>
        </footer>
      </div>
    </main>
  );
}
