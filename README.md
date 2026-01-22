# Ethos Token Scanner

A web app for the Ethos Vibeathon hackathon that scans Ethereum tokens to find Ethos-verified wallets and their credibility scores.

## Features

- Scan any Ethereum ERC20 token contract
- Discover Ethos-verified wallets that have interacted with the token
- View aggregate trust score and credibility metrics
- See individual user profiles with scores, vouches, and reviews
- Simple, clean UI with mobile responsiveness

## Tech Stack

- **Frontend:** Next.js 14 (App Router) + Tailwind CSS
- **Blockchain:** Infura API (Ethereum mainnet)
- **Credibility:** Ethos Network API

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Infura API key (already configured)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## How It Works

1. **User Input:** Enter an Ethereum token contract address
2. **Scan:** App fetches recent token transfer events (last 10,000 blocks)
3. **Extract Wallets:** Extracts unique wallet addresses from transfers
4. **Check Ethos:** Queries Ethos API to find verified users
5. **Display Results:** Shows trust score and list of verified wallets

## Example Tokens

Try these popular tokens:

- **USDC:** `0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48`
- **USDT:** `0xdAC17F958D2ee523a2206206994597C13D831ec7`
- **PEPE:** `0x6982508145454Ce325dDbE47a25d4ec3d2311933`

## Project Structure

```
/app
  /page.tsx              # Main page
  /layout.tsx            # Root layout
  /globals.css           # Global styles
  /api/scan/route.ts     # API endpoint for scanning
/components
  /TokenInput.tsx        # Input field + scan button
  /ResultsCard.tsx       # User card display
  /TrustScore.tsx        # Trust score summary
  /LoadingState.tsx      # Loading spinner
/lib
  /infura.ts             # Infura API integration
  /ethos.ts              # Ethos API integration
  /utils.ts              # Utility functions
```

## API Details

### Scan Endpoint

**POST** `/api/scan`

Request:
```json
{
  "tokenAddress": "0x..."
}
```

Response:
```json
{
  "trustScore": 1850,
  "totalWallets": 250,
  "ethosUsers": [...],
  "stats": {
    "totalUsers": 15,
    "totalPositiveReviews": 42,
    "totalVouches": 28
  }
}
```

## Notes

- Scans recent blockchain activity (last 10,000 blocks ≈ 33 hours)
- Batches Ethos API requests in groups of 50 for efficiency
- No wallet connection required
- No database - all data fetched on demand

## Built For

Ethos Vibeathon Hackathon 2026

---

**Made with ❤️ for the Ethos community** 
