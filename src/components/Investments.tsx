import { useState, useMemo } from 'react';
import { TrendingUp, TrendingDown, Bitcoin, PieChart as PieChartIcon, BarChart3, Search, Star, ArrowUpCircle, ArrowDownCircle, Activity, DollarSign, Percent, Eye, Heart } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

type Asset = {
  id: string;
  name: string;
  symbol: string;
  type: 'crypto' | 'fund' | 'stock';
  price: number;
  currency: 'TRY' | 'USD' | 'EUR';
  change24h: number;
  changePercent24h: number;
  volume24h: number;
  marketCap: number;
  sparklineData: number[];
};

type TabType = 'all' | 'crypto' | 'fund' | 'stock';
type SortType = 'default' | 'price-high' | 'price-low' | 'change-high' | 'change-low' | 'volume-high';

export default function Investments() {
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortType>('default');
  const [favorites, setFavorites] = useState<string[]>(['1', '7', '10']);

  // Mock market data - Piyasadaki varlıklar
  const assets: Asset[] = [
    // Crypto - Top coins
    {
      id: '1',
      name: 'Bitcoin',
      symbol: 'BTC',
      type: 'crypto',
      price: 2850000,
      currency: 'TRY',
      change24h: 125000,
      changePercent24h: 4.58,
      volume24h: 890000000000,
      marketCap: 56000000000000,
      sparklineData: [2700000, 2720000, 2680000, 2750000, 2800000, 2820000, 2850000],
    },
    {
      id: '2',
      name: 'Ethereum',
      symbol: 'ETH',
      type: 'crypto',
      price: 125000,
      currency: 'TRY',
      change24h: -3500,
      changePercent24h: -2.72,
      volume24h: 450000000000,
      marketCap: 15000000000000,
      sparklineData: [128000, 129000, 127000, 126500, 125800, 124500, 125000],
    },
    {
      id: '3',
      name: 'Binance Coin',
      symbol: 'BNB',
      type: 'crypto',
      price: 18500,
      currency: 'TRY',
      change24h: 450,
      changePercent24h: 2.49,
      volume24h: 12000000000,
      marketCap: 2850000000000,
      sparklineData: [18000, 18200, 17900, 18300, 18400, 18350, 18500],
    },
    {
      id: '4',
      name: 'Ripple',
      symbol: 'XRP',
      type: 'crypto',
      price: 22.50,
      currency: 'TRY',
      change24h: 1.25,
      changePercent24h: 5.88,
      volume24h: 8500000000,
      marketCap: 1200000000000,
      sparklineData: [21.0, 21.5, 21.2, 21.8, 22.2, 22.3, 22.5],
    },
    {
      id: '5',
      name: 'Cardano',
      symbol: 'ADA',
      type: 'crypto',
      price: 15.75,
      currency: 'TRY',
      change24h: -0.85,
      changePercent24h: -5.12,
      volume24h: 6200000000,
      marketCap: 550000000000,
      sparklineData: [16.8, 16.5, 16.2, 15.9, 15.7, 15.6, 15.75],
    },
    {
      id: '6',
      name: 'Solana',
      symbol: 'SOL',
      type: 'crypto',
      price: 5850,
      currency: 'TRY',
      change24h: 320,
      changePercent24h: 5.79,
      volume24h: 15000000000,
      marketCap: 2400000000000,
      sparklineData: [5500, 5600, 5450, 5700, 5800, 5780, 5850],
    },
    // Fonlar - Gerçek yatırım fonları
    {
      id: '7',
      name: 'Garanti Portföy Birinci Hisse Senedi Fonu',
      symbol: 'GPB',
      type: 'fund',
      price: 0.245678,
      currency: 'TRY',
      change24h: 0.008234,
      changePercent24h: 3.47,
      volume24h: 125000000,
      marketCap: 850000000,
      sparklineData: [0.238, 0.240, 0.239, 0.242, 0.244, 0.245, 0.2456],
    },
    {
      id: '8',
      name: 'İş Portföy Hisse Senedi Fonu',
      symbol: 'IPH',
      type: 'fund',
      price: 0.189432,
      currency: 'TRY',
      change24h: -0.003256,
      changePercent24h: -1.69,
      volume24h: 98000000,
      marketCap: 620000000,
      sparklineData: [0.192, 0.191, 0.190, 0.189, 0.188, 0.189, 0.1894],
    },
    {
      id: '9',
      name: 'Yapı Kredi Portföy Teknoloji Sektörü Hisse Senedi Fonu',
      symbol: 'YKP',
      type: 'fund',
      price: 0.356789,
      currency: 'TRY',
      change24h: 0.012345,
      changePercent24h: 3.58,
      volume24h: 156000000,
      marketCap: 920000000,
      sparklineData: [0.345, 0.348, 0.350, 0.352, 0.355, 0.356, 0.3567],
    },
    {
      id: '10',
      name: 'TEB Portföy Değişken Fon',
      symbol: 'TEB',
      type: 'fund',
      price: 0.428956,
      currency: 'TRY',
      change24h: 0.005678,
      changePercent24h: 1.34,
      volume24h: 87000000,
      marketCap: 450000000,
      sparklineData: [0.423, 0.425, 0.426, 0.427, 0.428, 0.4285, 0.4289],
    },
    {
      id: '11',
      name: 'Ak Portföy Birinci Hisse Senedi Fonu',
      symbol: 'AKP',
      type: 'fund',
      price: 0.567234,
      currency: 'TRY',
      change24h: -0.008765,
      changePercent24h: -1.52,
      volume24h: 72000000,
      marketCap: 380000000,
      sparklineData: [0.575, 0.573, 0.570, 0.568, 0.567, 0.5670, 0.5672],
    },
    // Hisse Senetleri - BIST & Global
    {
      id: '12',
      name: 'Türk Hava Yolları',
      symbol: 'THYAO',
      type: 'stock',
      price: 285.50,
      currency: 'TRY',
      change24h: 12.30,
      changePercent24h: 4.50,
      volume24h: 450000000,
      marketCap: 39400000000,
      sparklineData: [273, 276, 278, 280, 283, 284, 285.5],
    },
    {
      id: '13',
      name: 'Garanti Bankası',
      symbol: 'GARAN',
      type: 'stock',
      price: 102.40,
      currency: 'TRY',
      change24h: -2.10,
      changePercent24h: -2.01,
      volume24h: 850000000,
      marketCap: 43000000000,
      sparklineData: [104.5, 104, 103.5, 103, 102.8, 102.5, 102.4],
    },
    {
      id: '14',
      name: 'Ereğli Demir Çelik',
      symbol: 'EREGL',
      type: 'stock',
      price: 41.25,
      currency: 'TRY',
      change24h: 1.85,
      changePercent24h: 4.70,
      volume24h: 320000000,
      marketCap: 14400000000,
      sparklineData: [39.4, 39.8, 40.1, 40.5, 40.8, 41.0, 41.25],
    },
    {
      id: '15',
      name: 'Koç Holding',
      symbol: 'KCHOL',
      type: 'stock',
      price: 178.60,
      currency: 'TRY',
      change24h: 3.20,
      changePercent24h: 1.82,
      volume24h: 280000000,
      marketCap: 44600000000,
      sparklineData: [175.4, 176.2, 176.8, 177.5, 178.0, 178.3, 178.6],
    },
    {
      id: '16',
      name: 'Apple Inc.',
      symbol: 'AAPL',
      type: 'stock',
      price: 195.50,
      currency: 'USD',
      change24h: 3.25,
      changePercent24h: 1.69,
      volume24h: 58000000000,
      marketCap: 3020000000000,
      sparklineData: [192.25, 193.0, 193.5, 194.2, 194.8, 195.2, 195.5],
    },
    {
      id: '17',
      name: 'Tesla Inc.',
      symbol: 'TSLA',
      type: 'stock',
      price: 242.80,
      currency: 'USD',
      change24h: -5.60,
      changePercent24h: -2.25,
      volume24h: 95000000000,
      marketCap: 771000000000,
      sparklineData: [248.4, 247.2, 245.8, 244.5, 243.8, 243.2, 242.8],
    },
    {
      id: '18',
      name: 'Microsoft Corporation',
      symbol: 'MSFT',
      type: 'stock',
      price: 378.90,
      currency: 'USD',
      change24h: 8.45,
      changePercent24h: 2.28,
      volume24h: 42000000000,
      marketCap: 2810000000000,
      sparklineData: [370.45, 372.3, 374.8, 376.2, 377.5, 378.2, 378.9],
    },
  ];

  // Filter assets
  const filteredAssets = useMemo(() => {
    let filtered = [...assets];

    // Tab filter
    if (activeTab !== 'all') {
      filtered = filtered.filter(asset => asset.type === activeTab);
    }

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(asset =>
        asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.symbol.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'change-high':
        filtered.sort((a, b) => b.changePercent24h - a.changePercent24h);
        break;
      case 'change-low':
        filtered.sort((a, b) => a.changePercent24h - b.changePercent24h);
        break;
      case 'volume-high':
        filtered.sort((a, b) => b.volume24h - a.volume24h);
        break;
    }

    return filtered;
  }, [activeTab, searchQuery, sortBy]);

  // Market stats
  const marketStats = useMemo(() => {
    const cryptoCount = assets.filter(a => a.type === 'crypto').length;
    const fundCount = assets.filter(a => a.type === 'fund').length;
    const stockCount = assets.filter(a => a.type === 'stock').length;

    const gainers = assets.filter(a => a.changePercent24h > 0).length;
    const losers = assets.filter(a => a.changePercent24h < 0).length;

    const avgChange = assets.reduce((sum, a) => sum + a.changePercent24h, 0) / assets.length;

    const topGainer = [...assets].sort((a, b) => b.changePercent24h - a.changePercent24h)[0];
    const topLoser = [...assets].sort((a, b) => a.changePercent24h - b.changePercent24h)[0];

    return {
      totalAssets: assets.length,
      cryptoCount,
      fundCount,
      stockCount,
      gainers,
      losers,
      avgChange,
      topGainer,
      topLoser,
    };
  }, []);

  const formatCurrency = (number: number, currency: string = 'TRY') => {
    if (number < 1) {
      return `${getCurrencySymbol(currency)}${number.toFixed(6)}`;
    }
    return `${getCurrencySymbol(currency)}${Math.abs(number).toLocaleString('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1000000000) {
      return `₺${(volume / 1000000000).toFixed(2)}B`;
    } else if (volume >= 1000000) {
      return `₺${(volume / 1000000).toFixed(2)}M`;
    }
    return `₺${volume.toLocaleString('tr-TR')}`;
  };

  const getCurrencySymbol = (currency: string) => {
    switch (currency) {
      case 'USD': return '$';
      case 'EUR': return '€';
      default: return '₺';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'crypto':
        return Bitcoin;
      case 'fund':
        return PieChartIcon;
      case 'stock':
        return BarChart3;
      default:
        return Activity;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'crypto':
        return { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200', solid: 'bg-orange-500' };
      case 'fund':
        return { bg: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-200', solid: 'bg-purple-500' };
      case 'stock':
        return { bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-200', solid: 'bg-blue-500' };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200', solid: 'bg-gray-500' };
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'crypto':
        return 'Kripto';
      case 'fund':
        return 'Fon';
      case 'stock':
        return 'Hisse';
      default:
        return type;
    }
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  return (
    <section>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Marketler</h1>
        <p className="text-gray-500">Kripto, fon ve hisse senetlerini keşfedin</p>
      </div>

      {/* Market Overview */}
      <div className="grid lg:grid-cols-4 gap-4 mb-6">
        {/* Total Assets */}
        <div className="bg-gradient-to-br from-black to-gray-800 rounded-2xl shadow-lg p-6 text-white">
          <div className="flex items-center space-x-2 mb-3">
            <Activity className="w-5 h-5 text-[#9bff23]" />
            <p className="text-sm text-gray-300">Toplam Varlık</p>
          </div>
          <p className="text-3xl font-bold mb-2">{marketStats.totalAssets}</p>
          <p className="text-sm text-gray-400">
            {marketStats.cryptoCount} kripto • {marketStats.fundCount} fon • {marketStats.stockCount} hisse
          </p>
        </div>

        {/* Gainers/Losers */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-gray-500">Kazananlar/Kaybedenler</p>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-center">
              <div className="flex items-center space-x-1 text-[#9bff23] mb-1">
                <TrendingUp className="w-5 h-5" />
                <span className="text-2xl font-bold">{marketStats.gainers}</span>
              </div>
              <p className="text-xs text-gray-500">Yükselişte</p>
            </div>
            <div className="w-px h-12 bg-gray-200"></div>
            <div className="text-center">
              <div className="flex items-center space-x-1 text-[#FB0000] mb-1">
                <TrendingDown className="w-5 h-5" />
                <span className="text-2xl font-bold">{marketStats.losers}</span>
              </div>
              <p className="text-xs text-gray-500">Düşüşte</p>
            </div>
          </div>
        </div>

        {/* Top Gainer */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl border border-green-200 p-6">
          <div className="flex items-center space-x-2 mb-3">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <p className="text-sm text-gray-700 font-medium">En Çok Yükselen</p>
          </div>
          <p className="font-bold text-gray-900 mb-1">{marketStats.topGainer.symbol}</p>
          <p className="text-2xl font-bold text-green-600">
            +{marketStats.topGainer.changePercent24h.toFixed(2)}%
          </p>
        </div>

        {/* Top Loser */}
        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl border border-red-200 p-6">
          <div className="flex items-center space-x-2 mb-3">
            <TrendingDown className="w-5 h-5 text-red-600" />
            <p className="text-sm text-gray-700 font-medium">En Çok Düşen</p>
          </div>
          <p className="font-bold text-gray-900 mb-1">{marketStats.topLoser.symbol}</p>
          <p className="text-2xl font-bold text-red-600">
            {marketStats.topLoser.changePercent24h.toFixed(2)}%
          </p>
        </div>
      </div>

      {/* Category Cards */}
      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <button
          onClick={() => setActiveTab('crypto')}
          className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200 p-6 text-left hover:shadow-lg transition"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center">
                <Bitcoin className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900">Kriptolar</p>
                <p className="text-sm text-gray-600">{marketStats.cryptoCount} varlık</p>
              </div>
            </div>
            <ArrowUpCircle className="w-6 h-6 text-orange-600" />
          </div>
          <p className="text-sm text-gray-600">Bitcoin, Ethereum, ve daha fazlası</p>
        </button>

        <button
          onClick={() => setActiveTab('fund')}
          className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 p-6 text-left hover:shadow-lg transition"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-purple-500 flex items-center justify-center">
                <PieChartIcon className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900">Fonlar</p>
                <p className="text-sm text-gray-600">{marketStats.fundCount} varlık</p>
              </div>
            </div>
            <ArrowUpCircle className="w-6 h-6 text-purple-600" />
          </div>
          <p className="text-sm text-gray-600">Yatırım fonları ve portföyler</p>
        </button>

        <button
          onClick={() => setActiveTab('stock')}
          className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 p-6 text-left hover:shadow-lg transition"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900">Hisseler</p>
                <p className="text-sm text-gray-600">{marketStats.stockCount} varlık</p>
              </div>
            </div>
            <ArrowUpCircle className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-sm text-gray-600">BIST ve global hisse senetleri</p>
        </button>
      </div>

      {/* Tabs, Search & Sort */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          {/* Tabs */}
          <div className="flex items-center space-x-2 bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-lg transition ${
                activeTab === 'all'
                  ? 'bg-black text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Tümü
            </button>
            <button
              onClick={() => setActiveTab('crypto')}
              className={`px-4 py-2 rounded-lg transition ${
                activeTab === 'crypto'
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Kripto
            </button>
            <button
              onClick={() => setActiveTab('fund')}
              className={`px-4 py-2 rounded-lg transition ${
                activeTab === 'fund'
                  ? 'bg-purple-500 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Fonlar
            </button>
            <button
              onClick={() => setActiveTab('stock')}
              className={`px-4 py-2 rounded-lg transition ${
                activeTab === 'stock'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Hisseler
            </button>
          </div>

          {/* Search & Sort */}
          <div className="flex items-center space-x-3 w-full lg:w-auto">
            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortType)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-sm"
            >
              <option value="default">Varsayılan</option>
              <option value="price-high">Fiyat: Yüksek → Düşük</option>
              <option value="price-low">Fiyat: Düşük → Yüksek</option>
              <option value="change-high">Değişim: Yüksek → Düşük</option>
              <option value="change-low">Değişim: Düşük → Yüksek</option>
              <option value="volume-high">Hacim: Yüksek → Düşük</option>
            </select>

            {/* Search */}
            <div className="relative flex-1 lg:flex-none lg:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Varlık ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Assets List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-gray-900">
            {activeTab === 'all' ? 'Tüm Varlıklar' : 
             activeTab === 'crypto' ? 'Kriptolar' :
             activeTab === 'fund' ? 'Fonlar' : 'Hisse Senetleri'}
          </h3>
          <p className="text-sm text-gray-500">{filteredAssets.length} varlık</p>
        </div>

        {filteredAssets.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500 mb-2">Varlık bulunamadı</p>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-sm text-black hover:underline font-medium"
              >
                Aramayı temizle
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            {filteredAssets.map((asset) => {
              const IconComponent = getTypeIcon(asset.type);
              const colors = getTypeColor(asset.type);
              const isFavorite = favorites.includes(asset.id);

              return (
                <div
                  key={asset.id}
                  className="group flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition"
                >
                  <div className="flex items-center space-x-4 flex-1 min-w-0">
                    {/* Icon & Info */}
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => toggleFavorite(asset.id)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition"
                      >
                        <Heart 
                          className={`w-5 h-5 transition ${
                            isFavorite 
                              ? 'fill-red-500 text-red-500' 
                              : 'text-gray-400 hover:text-red-500'
                          }`}
                        />
                      </button>

                      <div className={`w-12 h-12 rounded-full ${colors.bg} flex items-center justify-center flex-shrink-0`}>
                        <IconComponent className={`w-6 h-6 ${colors.text}`} />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <p className="font-semibold text-gray-900 truncate">{asset.name}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${colors.bg} ${colors.text} font-medium flex-shrink-0`}>
                          {asset.symbol}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${colors.bg} ${colors.text} flex-shrink-0`}>
                          {getTypeLabel(asset.type)}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3 text-sm text-gray-500">
                        <span>Hacim: {formatVolume(asset.volume24h)}</span>
                      </div>
                    </div>

                    {/* Mini Chart */}
                    <div className="hidden lg:block w-32 h-12">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={asset.sparklineData.map((val, i) => ({ value: val, index: i }))}>
                          <Line 
                            type="monotone" 
                            dataKey="value" 
                            stroke={asset.changePercent24h >= 0 ? '#9bff23' : '#FB0000'} 
                            strokeWidth={2}
                            dot={false}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Price & Change */}
                  <div className="text-right">
                    <p className="text-xl font-bold text-gray-900 mb-1">
                      {formatCurrency(asset.price, asset.currency)}
                    </p>
                    <div className={`flex items-center justify-end space-x-1 text-sm font-medium ${
                      asset.changePercent24h >= 0 ? 'text-[#9bff23]' : 'text-[#FB0000]'
                    }`}>
                      {asset.changePercent24h >= 0 ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span>
                        {asset.changePercent24h >= 0 ? '+' : ''}
                        {asset.changePercent24h.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Custom Scrollbar Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }
      `}</style>
    </section>
  );
}