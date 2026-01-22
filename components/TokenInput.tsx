'use client';

interface TokenInputProps {
  value: string;
  onChange: (value: string) => void;
  onScan: () => void;
  isLoading: boolean;
}

export default function TokenInput({ value, onChange, onScan, isLoading }: TokenInputProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onScan();
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter Ethereum token contract address (0x...)"
          className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !value}
          className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Scanning...' : 'Scan'}
        </button>
      </div>

      {/* Example tokens */}
      <div className="mt-4 text-sm text-gray-600">
        <p className="mb-2">Try these examples:</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onChange('0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48')}
            className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-xs"
            disabled={isLoading}
          >
            USDC
          </button>
          <button
            type="button"
            onClick={() => onChange('0xdAC17F958D2ee523a2206206994597C13D831ec7')}
            className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-xs"
            disabled={isLoading}
          >
            USDT
          </button>
          <button
            type="button"
            onClick={() => onChange('0x6982508145454Ce325dDbE47a25d4ec3d2311933')}
            className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-xs"
            disabled={isLoading}
          >
            PEPE
          </button>
        </div>
      </div>
    </form>
  );
}
