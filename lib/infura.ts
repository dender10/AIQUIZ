import { extractAddressFromTopic, deduplicateAddresses } from './utils';

const INFURA_ENDPOINT = `https://mainnet.infura.io/v3/${process.env.INFURA_API_KEY}`;

// ERC20 Transfer event signature
const TRANSFER_EVENT_SIGNATURE = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';

interface InfuraLog {
  topics: string[];
  blockNumber: string;
}

interface InfuraResponse {
  result?: InfuraLog[];
  error?: {
    message: string;
  };
}

/**
 * Get current block number
 */
async function getCurrentBlockNumber(): Promise<number> {
  const response = await fetch(INFURA_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      method: 'eth_blockNumber',
      params: [],
      id: 1,
    }),
  });

  const data = await response.json();
  if (data.error) {
    throw new Error(`Infura error: ${data.error.message}`);
  }

  return parseInt(data.result, 16);
}

/**
 * Fetch token transfer events and extract unique wallet addresses
 */
export async function fetchTokenTransfers(tokenAddress: string): Promise<string[]> {
  // Get current block number and calculate range (last 10,000 blocks ~33 hours)
  const currentBlock = await getCurrentBlockNumber();
  const fromBlock = Math.max(0, currentBlock - 10000);

  const response = await fetch(INFURA_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      method: 'eth_getLogs',
      params: [
        {
          address: tokenAddress,
          topics: [TRANSFER_EVENT_SIGNATURE],
          fromBlock: `0x${fromBlock.toString(16)}`,
          toBlock: 'latest',
        },
      ],
      id: 1,
    }),
  });

  const data: InfuraResponse = await response.json();

  if (data.error) {
    throw new Error(`Infura error: ${data.error.message}`);
  }

  if (!data.result || data.result.length === 0) {
    return [];
  }

  // Extract addresses from logs
  const addresses: string[] = [];

  for (const log of data.result) {
    if (log.topics.length >= 3) {
      // topics[1] = from address, topics[2] = to address
      const fromAddress = extractAddressFromTopic(log.topics[1]);
      const toAddress = extractAddressFromTopic(log.topics[2]);

      addresses.push(fromAddress, toAddress);
    }
  }

  // Deduplicate and return
  return deduplicateAddresses(addresses);
}
