/**
 * Extract Ethereum address from padded topic (32 bytes -> 20 bytes)
 */
export function extractAddressFromTopic(topic: string): string {
  // Topics are 32 bytes (66 chars with 0x), addresses are 20 bytes (40 chars)
  // Extract last 40 chars and add 0x prefix
  return '0x' + topic.slice(26);
}

/**
 * Validate Ethereum address format
 */
export function isValidAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

/**
 * Calculate aggregate trust score from Ethos users
 */
export function calculateTrustScore(ethosUsers: Array<{ score: number }>): number {
  if (ethosUsers.length === 0) return 0;

  const totalScore = ethosUsers.reduce((sum, user) => sum + user.score, 0);
  return Math.round(totalScore / ethosUsers.length);
}

/**
 * Deduplicate array of addresses
 */
export function deduplicateAddresses(addresses: string[]): string[] {
  return Array.from(new Set(addresses.map(addr => addr.toLowerCase())));
}

/**
 * Format large numbers with commas
 */
export function formatNumber(num: number): string {
  return num.toLocaleString();
}
