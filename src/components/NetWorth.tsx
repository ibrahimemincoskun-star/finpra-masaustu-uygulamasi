import { TrendingUp, TrendingDown, Wallet, CreditCard, Building2, PiggyBank, DollarSign, Euro, Coins } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import { useState, useEffect } from 'react';
import { getCryptoPrice } from '../utils/cryptoPrices';

export default function NetWorth() {
  const [selectedCurrency, setSelectedCurrency] = useState<'TRY' | 'USD' | 'EUR' | 'GBP' | 'MKD'>('TRY');
  
  // Load accounts from localStorage immediately
  const getInitialAccounts = () => {
    const stored = localStorage.getItem('finpraAccounts');
    const loadedAccounts = stored ? JSON.parse(stored) : [];
    console.log('NetWorth: Initial accounts loaded:', loadedAccounts);
    return loadedAccounts;
  };
  
  const [accounts, setAccounts] = useState<any[]>(getInitialAccounts());

  // Exchange rates (can be updated dynamically)
  const exchangeRates = {
    TRY: 1,
    USD: 34.50,
    EUR: 37.80,
    GBP: 43.20,
    MKD: 1.96,
  };

  const currencySymbols = {
    TRY: '₺',
    USD: '$',
    EUR: '€',
    GBP: '£',
    MKD: 'ден',
  };

  // Listen for storage changes from other components
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'finpraAccounts') {
        const stored = localStorage.getItem('finpraAccounts');
        const loadedAccounts = stored ? JSON.parse(stored) : [];
        console.log('NetWorth: Accounts updated from localStorage:', loadedAccounts);
        setAccounts(loadedAccounts);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Also listen for custom events (for changes in the same window)
    const handleAccountsUpdate = () => {
      const stored = localStorage.getItem('finpraAccounts');
      const loadedAccounts = stored ? JSON.parse(stored) : [];
      console.log('NetWorth: Accounts updated from custom event:', loadedAccounts);
      setAccounts(loadedAccounts);
    };
    window.addEventListener('accountsUpdated', handleAccountsUpdate);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('accountsUpdated', handleAccountsUpdate);
    };
  }, []);

  // Convert to selected currency
  const convertCurrency = (amount: number, fromCurrency: string) => {
    const amountInTRY = amount * (exchangeRates[fromCurrency as keyof typeof exchangeRates] || 1);
    const rate = exchangeRates[selectedCurrency];
    return amountInTRY / rate;
  };

  // Calculate totals
  const calculateTotals = () => {
    let totalAssets = 0;
    let totalLiabilities = 0;
    let creditCards = 0;
    let bankAccounts = 0;
    let savings = 0;
    let investments = 0;

    accounts.forEach((account: any) => {
      let balanceInSelectedCurrency;
      
      // For crypto investments, calculate USD value first, then convert
      if (account.type === 'investment' && account.investmentType === 'crypto' && account.investmentName) {
        const usdValue = account.balance * getCryptoPrice(account.investmentName);
        // Convert USD value to TRY first, then to selected currency
        const amountInTRY = usdValue * exchangeRates['USD'];
        balanceInSelectedCurrency = amountInTRY / exchangeRates[selectedCurrency];
      } else {
        // Regular balance conversion
        balanceInSelectedCurrency = convertCurrency(account.balance, account.currency);
      }

      if (account.type === 'credit') {
        creditCards += balanceInSelectedCurrency;
        totalLiabilities += balanceInSelectedCurrency;
      } else if (account.type === 'bank') {
        bankAccounts += balanceInSelectedCurrency;
        totalAssets += balanceInSelectedCurrency;
      } else if (account.type === 'savings') {
        savings += balanceInSelectedCurrency;
        totalAssets += balanceInSelectedCurrency;
      } else if (account.type === 'investment') {
        investments += balanceInSelectedCurrency;
        totalAssets += balanceInSelectedCurrency;
      }
    });

    const netWorth = totalAssets - totalLiabilities;

    return {
      totalAssets,
      totalLiabilities,
      netWorth,
      creditCards,
      bankAccounts,
      savings,
      investments,
    };
  };

  const totals = calculateTotals();

  const formatCurrency = (number: number) => {
    const symbol = currencySymbols[selectedCurrency];
    return `${symbol}${Math.abs(number).toLocaleString('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  // Asset distribution data
  const assetDistribution = [
    { name: 'Banka Hesapları', value: totals.bankAccounts, color: '#535353' },
    { name: 'Birikim', value: totals.savings, color: '#6b7280' },
    { name: 'Yatırım', value: totals.investments, color: '#9bff23' },
  ].filter(item => item.value > 0);

  // Net worth trend (mock data for now - will be replaced with real historical data)
  const netWorthTrend = [
    { month: 'Oca', value: totals.netWorth * 0.7 },
    { month: 'Şub', value: totals.netWorth * 0.75 },
    { month: 'Mar', value: totals.netWorth * 0.8 },
    { month: 'Nis', value: totals.netWorth * 0.85 },
    { month: 'May', value: totals.netWorth * 0.9 },
    { month: 'Haz', value: totals.netWorth * 0.95 },
    { month: 'Tem', value: totals.netWorth },
  ];

  // Calculate month over month change
  const lastMonth = netWorthTrend[netWorthTrend.length - 2]?.value || 0;
  const currentMonth = netWorthTrend[netWorthTrend.length - 1]?.value || 0;
  const monthlyChange = currentMonth - lastMonth;
  const monthlyChangePercent = lastMonth > 0 ? (monthlyChange / lastMonth) * 100 : 0;

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="text-sm font-medium text-gray-900 mb-1">{payload[0].payload.month}</p>
          <p className="text-sm text-[#9bff23]">
            Net Değer: {formatCurrency(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const percentage = totals.totalAssets > 0 
        ? ((payload[0].value / totals.totalAssets) * 100).toFixed(1)
        : 0;
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="text-sm font-medium text-gray-900 mb-1">{payload[0].name}</p>
          <p className="text-sm" style={{ color: payload[0].payload.color }}>
            {formatCurrency(payload[0].value)} ({percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <section>
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Net Değer</h1>
          <p className="text-gray-500">Toplam varlıklarınız ve borçlarınız</p>
        </div>

        {/* Currency Selector */}
        <div className="flex items-center space-x-2 bg-white rounded-xl border border-gray-200 p-1">
          {(['TRY', 'USD', 'EUR', 'GBP', 'MKD'] as const).map((currency) => (
            <button
              key={currency}
              onClick={() => setSelectedCurrency(currency)}
              className={`px-4 py-2 rounded-lg transition-all ${
                selectedCurrency === currency
                  ? 'bg-black text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span className="font-semibold">{currency}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        {/* Net Worth Card */}
        <div className="lg:col-span-1 bg-gradient-to-br from-black to-gray-800 rounded-2xl shadow-lg p-8 text-white">
          <div className="flex items-center space-x-2 mb-4">
            <Wallet className="w-5 h-5 text-[#9bff23]" />
            <p className="text-sm text-gray-300">Net Değer</p>
          </div>
          <p className="text-4xl font-bold mb-4">
            {formatCurrency(totals.netWorth)}
          </p>
          
          {monthlyChange !== 0 && (
            <div className={`flex items-center space-x-2 ${
              monthlyChange >= 0 ? 'text-[#9bff23]' : 'text-red-400'
            }`}>
              {monthlyChange >= 0 ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span className="text-sm font-medium">
                {monthlyChange >= 0 ? '+' : ''}{formatCurrency(monthlyChange)} 
                ({monthlyChangePercent >= 0 ? '+' : ''}{monthlyChangePercent.toFixed(2)}%)
              </span>
              <span className="text-sm text-gray-400">bu ay</span>
            </div>
          )}
        </div>

        {/* Total Assets */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="font-medium text-gray-700">Toplam Varlıklar</p>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-2">
            {formatCurrency(totals.totalAssets)}
          </p>
          <p className="text-sm text-gray-500">
            {accounts.filter((acc: any) => acc.type !== 'credit').length} hesap
          </p>
        </div>

        {/* Total Liabilities */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
            <p className="font-medium text-gray-700">Toplam Borçlar</p>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-2">
            {formatCurrency(totals.totalLiabilities)}
          </p>
          <p className="text-sm text-gray-500">
            {accounts.filter((acc: any) => acc.type === 'credit').length} kredi kartı
          </p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Net Worth Trend */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8" style={{ minHeight: '400px' }}>
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-1">Net Değer Trendi</h3>
            <p className="text-sm text-gray-500">Son 7 ay</p>
          </div>

          {totals.netWorth === 0 ? (
            <div className="h-[300px] flex items-center justify-center text-gray-500">
              Henüz veri yok
            </div>
          ) : (
            <div style={{ width: '100%', height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={netWorthTrend}>
                  <defs>
                    <linearGradient id="colorNetWorth" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#9bff23" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#9bff23" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="month" 
                    stroke="#6b7280" 
                    fontSize={12}
                    tickLine={false}
                  />
                  <YAxis 
                    stroke="#6b7280" 
                    fontSize={12}
                    tickLine={false}
                    tickFormatter={(value) => `${currencySymbols[selectedCurrency]}${(value / 1000).toFixed(0)}K`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#9bff23" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorNetWorth)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Asset Distribution */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8" style={{ minHeight: '400px' }}>
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-1">Varlık Dağılımı</h3>
            <p className="text-sm text-gray-500">Toplam varlıklar</p>
          </div>

          {assetDistribution.length === 0 ? (
            <div className="h-[200px] flex items-center justify-center text-gray-500 text-sm">
              Henüz varlık yok
            </div>
          ) : (
            <>
              <div style={{ width: '100%', height: '200px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={assetDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {assetDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<PieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legend */}
              <div className="mt-4 space-y-3">
                {assetDistribution.map((item) => {
                  const percentage = totals.totalAssets > 0 
                    ? ((item.value / totals.totalAssets) * 100).toFixed(1)
                    : 0;
                  return (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        ></div>
                        <span className="text-sm text-gray-700">{item.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">
                        {percentage}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Detailed Breakdown */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Assets Breakdown */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h3 className="font-semibold text-gray-900 mb-6">Varlıklar Detayı</h3>
          
          <div className="space-y-4">
            {/* Bank Accounts */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-gray-700 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Banka Hesapları</p>
                  <p className="text-sm text-gray-500">
                    {accounts.filter((acc: any) => acc.type === 'bank').length} hesap
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">{formatCurrency(totals.bankAccounts)}</p>
                <p className="text-sm text-gray-500">
                  {totals.totalAssets > 0 
                    ? ((totals.bankAccounts / totals.totalAssets) * 100).toFixed(1)
                    : 0}%
                </p>
              </div>
            </div>

            {/* Savings */}
            <div className="flex items-center justify-between p-4 bg-gray-100 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-gray-600 flex items-center justify-center">
                  <PiggyBank className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Birikim Hesapları</p>
                  <p className="text-sm text-gray-500">
                    {accounts.filter((acc: any) => acc.type === 'savings').length} hesap
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">{formatCurrency(totals.savings)}</p>
                <p className="text-sm text-gray-500">
                  {totals.totalAssets > 0 
                    ? ((totals.savings / totals.totalAssets) * 100).toFixed(1)
                    : 0}%
                </p>
              </div>
            </div>

            {/* Investments */}
            <div className="flex items-center justify-between p-4 bg-[#9bff23]/10 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-[#9bff23] flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-black" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Yatırım Hesapları</p>
                  <p className="text-sm text-gray-500">
                    {accounts.filter((acc: any) => acc.type === 'investment').length} hesap
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">{formatCurrency(totals.investments)}</p>
                <p className="text-sm text-gray-500">
                  {totals.totalAssets > 0 
                    ? ((totals.investments / totals.totalAssets) * 100).toFixed(1)
                    : 0}%
                </p>
              </div>
            </div>
          </div>

          {/* Total */}
          <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
            <p className="font-semibold text-gray-900">Toplam Varlıklar</p>
            <p className="text-xl font-bold text-green-600">{formatCurrency(totals.totalAssets)}</p>
          </div>
        </div>

        {/* Liabilities Breakdown */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h3 className="font-semibold text-gray-900 mb-6">Borçlar Detayı</h3>
          
          <div className="space-y-4">
            {/* Credit Cards */}
            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Kredi Kartları</p>
                  <p className="text-sm text-gray-500">
                    {accounts.filter((acc: any) => acc.type === 'credit').length} kart
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">{formatCurrency(totals.creditCards)}</p>
                <p className="text-sm text-gray-500">100%</p>
              </div>
            </div>

            {/* Placeholder for future debt types */}
            <div className="p-6 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 text-center">
              <p className="text-sm text-gray-500">
                Diğer borç türleri buraya eklenecek
              </p>
              <p className="text-xs text-gray-400 mt-1">
                (Krediler, taksitler vb.)
              </p>
            </div>
          </div>

          {/* Total */}
          <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
            <p className="font-semibold text-gray-900">Toplam Borçlar</p>
            <p className="text-xl font-bold text-red-600">{formatCurrency(totals.totalLiabilities)}</p>
          </div>

          {/* Net Worth Summary */}
          <div className="mt-6 p-4 bg-gradient-to-r from-gray-900 to-black rounded-xl">
            <div className="flex items-center justify-between text-white">
              <p className="font-semibold">Net Değer</p>
              <p className="text-2xl font-bold text-[#9bff23]">
                {formatCurrency(totals.netWorth)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-2">
            <DollarSign className="w-4 h-4 text-gray-500" />
            <p className="text-sm text-gray-500">Borç/Varlık Oranı</p>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {totals.totalAssets > 0 
              ? ((totals.totalLiabilities / totals.totalAssets) * 100).toFixed(1)
              : 0}%
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-2">
            <Wallet className="w-4 h-4 text-gray-500" />
            <p className="text-sm text-gray-500">Toplam Hesap</p>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {accounts.length}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="w-4 h-4 text-gray-500" />
            <p className="text-sm text-gray-500">En Büyük Varlık</p>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {formatCurrency(Math.max(totals.bankAccounts, totals.savings, totals.investments))}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-2">
            <Coins className="w-4 h-4 text-gray-500" />
            <p className="text-sm text-gray-500">Ortalama Hesap</p>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {accounts.length > 0 
              ? formatCurrency((totals.totalAssets + totals.totalLiabilities) / accounts.length)
              : formatCurrency(0)
            }
          </p>
        </div>
      </div>
    </section>
  );
}