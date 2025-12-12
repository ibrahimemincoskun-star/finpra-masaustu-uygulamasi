// Mock cryptocurrency prices in USD
// In a real application, these would be fetched from an API like CoinGecko or Binance

export type CryptoPrices = {
  [key: string]: number;
};

// Mock prices (updated as of Dec 2025)
export const mockCryptoPrices: CryptoPrices = {
  'Bitcoin': 97500.00,
  'Ethereum': 3850.00,
  'Tether': 1.00,
  'Binance Coin': 685.00,
  'Solana': 215.50,
  'Ripple': 2.35,
  'USD Coin': 1.00,
  'Cardano': 1.15,
  'Avalanche': 42.50,
  'Dogecoin': 0.38,
  'TRON': 0.25,
  'Polkadot': 7.80,
  'Polygon': 1.05,
  'Chainlink': 23.50,
  'Shiba Inu': 0.000028,
  'Uniswap': 14.20,
  'Litecoin': 108.00,
  'Cosmos': 9.50,
  'Stellar': 0.42,
  'Algorand': 0.38,
};

// Get crypto price by name
export const getCryptoPrice = (cryptoName: string): number => {
  return mockCryptoPrices[cryptoName] || 0;
};

// Calculate USD value for crypto holdings
export const calculateCryptoValue = (cryptoName: string, amount: number): number => {
  const price = getCryptoPrice(cryptoName);
  return price * amount;
};

// Format USD value
export const formatUSD = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

// Format large numbers with K, M, B suffixes
export const formatCompactUSD = (value: number): string => {
  if (value >= 1000000000) {
    return `$${(value / 1000000000).toFixed(2)}B`;
  }
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(2)}M`;
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(2)}K`;
  }
  return formatUSD(value);
};
