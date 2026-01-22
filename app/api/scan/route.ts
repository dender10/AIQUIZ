import { NextRequest, NextResponse } from 'next/server';
import { fetchTokenTransfers } from '@/lib/infura';
import { fetchEthosUsers, calculateEthosStats } from '@/lib/ethos';
import { isValidAddress, calculateTrustScore } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { tokenAddress } = body;

    // Validate token address
    if (!tokenAddress || !isValidAddress(tokenAddress)) {
      return NextResponse.json(
        { error: 'Invalid Ethereum token address' },
        { status: 400 }
      );
    }

    // Step 1: Fetch token transfers from Infura
    console.log(`Fetching transfers for token: ${tokenAddress}`);
    const walletAddresses = await fetchTokenTransfers(tokenAddress);

    if (walletAddresses.length === 0) {
      return NextResponse.json({
        trustScore: 0,
        totalWallets: 0,
        ethosUsers: [],
        stats: {
          totalUsers: 0,
          totalPositiveReviews: 0,
          totalVouches: 0,
        },
        message: 'No transfer activity found for this token in recent blocks',
      });
    }

    console.log(`Found ${walletAddresses.length} unique wallet addresses`);

    // Step 2: Check wallets against Ethos API
    const ethosUsers = await fetchEthosUsers(walletAddresses);

    if (ethosUsers.length === 0) {
      return NextResponse.json({
        trustScore: 0,
        totalWallets: walletAddresses.length,
        ethosUsers: [],
        stats: {
          totalUsers: 0,
          totalPositiveReviews: 0,
          totalVouches: 0,
        },
        message: 'No Ethos-verified wallets found',
      });
    }

    console.log(`Found ${ethosUsers.length} Ethos-verified users`);

    // Step 3: Calculate trust score and stats
    const trustScore = calculateTrustScore(ethosUsers);
    const stats = calculateEthosStats(ethosUsers);

    return NextResponse.json({
      trustScore,
      totalWallets: walletAddresses.length,
      ethosUsers: ethosUsers.sort((a, b) => b.score - a.score), // Sort by score descending
      stats,
    });
  } catch (error) {
    console.error('Scan error:', error);

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Failed to scan token',
      },
      { status: 500 }
    );
  }
}
