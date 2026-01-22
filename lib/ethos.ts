const ETHOS_API_BASE = 'https://api.ethos.network';
const ETHOS_CLIENT_HEADER = 'ethos-token-scanner';

export interface EthosUser {
  id: number;
  profileId: number;
  displayName: string;
  username: string;
  avatarUrl?: string;
  score: number;
  status: string;
  stats: {
    review: {
      received: {
        negative: number;
        neutral: number;
        positive: number;
      };
    };
    vouch: {
      received: {
        amountWeiTotal: string;
        count: number;
      };
    };
  };
}

interface EthosResponse {
  data?: EthosUser[];
  error?: string;
}

/**
 * Fetch Ethos users by wallet addresses in batches
 */
export async function fetchEthosUsers(addresses: string[]): Promise<EthosUser[]> {
  if (addresses.length === 0) return [];

  const ethosUsers: EthosUser[] = [];
  const BATCH_SIZE = 50;

  // Process in batches of 50
  for (let i = 0; i < addresses.length; i += BATCH_SIZE) {
    const batch = addresses.slice(i, i + BATCH_SIZE);

    try {
      const response = await fetch(`${ETHOS_API_BASE}/api/v2/users/by/address`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Ethos-Client': ETHOS_CLIENT_HEADER,
        },
        body: JSON.stringify({ addresses: batch }),
      });

      if (!response.ok) {
        console.error(`Ethos API error for batch ${i / BATCH_SIZE}: ${response.statusText}`);
        continue;
      }

      const data: EthosResponse = await response.json();

      if (data.data && Array.isArray(data.data)) {
        ethosUsers.push(...data.data);
      }
    } catch (error) {
      console.error(`Error fetching Ethos batch ${i / BATCH_SIZE}:`, error);
      continue;
    }
  }

  return ethosUsers;
}

/**
 * Calculate aggregate statistics from Ethos users
 */
export function calculateEthosStats(users: EthosUser[]) {
  const totalPositiveReviews = users.reduce(
    (sum, user) => sum + user.stats.review.received.positive,
    0
  );
  const totalVouches = users.reduce(
    (sum, user) => sum + user.stats.vouch.received.count,
    0
  );

  return {
    totalUsers: users.length,
    totalPositiveReviews,
    totalVouches,
  };
}
