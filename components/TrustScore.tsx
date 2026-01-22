import { formatNumber } from '@/lib/utils';

interface TrustScoreProps {
  trustScore: number;
  totalWallets: number;
  ethosUserCount: number;
  stats: {
    totalUsers: number;
    totalPositiveReviews: number;
    totalVouches: number;
  };
}

export default function TrustScore({ trustScore, totalWallets, ethosUserCount, stats }: TrustScoreProps) {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8 mb-8">
      <div className="text-center mb-6">
        <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
          Aggregate Trust Score
        </h2>
        <div className="text-6xl font-bold text-blue-600">
          {trustScore}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <div className="bg-white rounded-lg p-4">
          <div className="text-2xl font-bold text-gray-800">{formatNumber(ethosUserCount)}</div>
          <div className="text-xs text-gray-600 mt-1">Ethos Users</div>
        </div>
        <div className="bg-white rounded-lg p-4">
          <div className="text-2xl font-bold text-gray-800">{formatNumber(totalWallets)}</div>
          <div className="text-xs text-gray-600 mt-1">Total Wallets</div>
        </div>
        <div className="bg-white rounded-lg p-4">
          <div className="text-2xl font-bold text-gray-800">{formatNumber(stats.totalPositiveReviews)}</div>
          <div className="text-xs text-gray-600 mt-1">Positive Reviews</div>
        </div>
        <div className="bg-white rounded-lg p-4">
          <div className="text-2xl font-bold text-gray-800">{formatNumber(stats.totalVouches)}</div>
          <div className="text-xs text-gray-600 mt-1">Vouches</div>
        </div>
      </div>
    </div>
  );
}
