import { EthosUser } from '@/lib/ethos';

interface ResultsCardProps {
  user: EthosUser;
}

export default function ResultsCard({ user }: ResultsCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="flex-shrink-0">
          {user.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.displayName}
              className="w-14 h-14 rounded-full object-cover"
            />
          ) : (
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white font-bold text-xl">
              {user.displayName[0].toUpperCase()}
            </div>
          )}
        </div>

        {/* User Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-gray-900 truncate">
              {user.displayName}
            </h3>
            {user.username && (
              <span className="text-sm text-gray-500">@{user.username}</span>
            )}
          </div>

          {/* Score */}
          <div className="flex items-center gap-4 mb-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Score:</span>
              <span className="text-lg font-bold text-blue-600">{user.score}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Vouches:</span>
              <span className="font-semibold text-gray-800">
                {user.stats.vouch.received.count}
              </span>
            </div>
          </div>

          {/* Reviews */}
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-1">
              <span className="text-green-600">✓</span>
              <span className="text-gray-700">
                {user.stats.review.received.positive} positive
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-gray-400">−</span>
              <span className="text-gray-700">
                {user.stats.review.received.neutral} neutral
              </span>
            </div>
            {user.stats.review.received.negative > 0 && (
              <div className="flex items-center gap-1">
                <span className="text-red-600">✗</span>
                <span className="text-gray-700">
                  {user.stats.review.received.negative} negative
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
