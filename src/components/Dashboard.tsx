import type { Transaction, UserProfile } from '../App';
import { TrendingUp, ChevronRight, ChevronDown, Info, CreditCard, Wallet, PiggyBank, TrendingDown, Building2, RefreshCw, Plus, ArrowUpCircle, ArrowDownCircle, Calendar, Clock, Utensils, ShoppingBag, Home, Car, Briefcase, Heart, ArrowRight, Bitcoin, Keyboard, Camera } from 'lucide-react';
import { useState, useMemo, useEffect, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getCryptoPrice } from '../utils/cryptoPrices';
import ManualTransactionModal from './ManualTransactionModal';
import VisualTransactionModal from './VisualTransactionModal';

type DashboardProps = {
  transactions: Transaction[];
  isLoading: boolean;
  onRefresh: () => void;
  onNavigate?: (page: 'budget') => void;
  userProfile?: UserProfile;
};

export default function Dashboard({ transactions, isLoading, onRefresh, onNavigate, userProfile }: DashboardProps) {
  const [expandedAccount, setExpandedAccount] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);
  const [isVisualModalOpen, setIsVisualModalOpen] = useState(false);
  const addMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (addMenuRef.current && !addMenuRef.current.contains(event.target as Node)) {
        setShowAddMenu(false);
      }
    };

    if (showAddMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showAddMenu]);

  // Load accounts from localStorage
  const getAccounts = () => {
    const stored = localStorage.getItem('finpraAccounts');
    return stored ? JSON.parse(stored) : [];
  };

  const accounts = getAccounts();

  // Exchange rates (can be updated dynamically)
  const exchangeRates = {
    TRY: 1,
    USD: 34.50,
    EUR: 37.80,
    GBP: 43.20,
  };

  // Convert to TRY
  const convertToTRY = (amount: number, currency: string) => {
    const rate = exchangeRates[currency as keyof typeof exchangeRates] || 1;
    return amount * rate;
  };

  // Calculate totals by account type
  const getAccountTotals = () => {
    const totals = {
      credit: 0,
      bank: 0,
      savings: 0,
      investment: 0,
    };

    accounts.forEach((account: any) => {
      if (totals.hasOwnProperty(account.type)) {
        let amountInTRY;
        
        // For crypto investments, calculate value based on price * amount
        if (account.type === 'investment' && account.investmentType === 'crypto' && account.investmentName) {
          const cryptoPriceUSD = getCryptoPrice(account.investmentName);
          const valueInUSD = account.balance * cryptoPriceUSD;
          amountInTRY = valueInUSD * exchangeRates.USD;
        } else {
          amountInTRY = convertToTRY(account.balance, account.currency);
        }
        
        totals[account.type as keyof typeof totals] += amountInTRY;
      }
    });

    return totals;
  };

  const accountTotals = getAccountTotals();

  const calculateSummary = () => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    let thisMonthExpense = 0;
    let thisMonthIncome = 0;
    let lastMonthExpense = 0;
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((t) => {
      const transactionDate = new Date(t.date);
      const transactionMonth = transactionDate.getMonth();
      const transactionYear = transactionDate.getFullYear();

      if (t.type === 'income') totalIncome += t.amount;
      else if (t.type === 'expense') totalExpense += t.amount;

      if (transactionYear === currentYear && transactionMonth === currentMonth) {
        if (t.type === 'expense') {
          thisMonthExpense += t.amount;
        } else if (t.type === 'income') {
          thisMonthIncome += t.amount;
        }
      }

      if (t.type === 'expense' && transactionYear === currentYear && transactionMonth === currentMonth - 1) {
        lastMonthExpense += t.amount;
      }
    });

    const difference = thisMonthExpense - lastMonthExpense;
    const netCash = totalIncome - totalExpense;
    const thisMonthNet = thisMonthIncome - thisMonthExpense;

    return { 
      thisMonthExpense,
      thisMonthIncome,
      thisMonthNet,
      lastMonthExpense, 
      difference,
      totalIncome,
      totalExpense,
      netCash,
      transactionCount: transactions.length 
    };
  };

  const summary = calculateSummary();

  const formatCurrency = (number: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(number);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    const userName = userProfile?.firstName || 'Kullanıcı';
    
    if (hour < 12) return `Günaydın, ${userName}`;
    if (hour < 18) return `İyi günler, ${userName}`;
    return `İyi akşamlar, ${userName}`;
  };

  const getDaysUntilPayday = () => {
    const today = new Date();
    const currentDay = today.getDate();
    const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    
    // Assuming payday is the last day of the month
    if (currentDay < lastDayOfMonth) {
      return lastDayOfMonth - currentDay;
    }
    return 0;
  };

  const getDaysUntil = (dateString: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const targetDate = new Date(dateString);
    targetDate.setHours(0, 0, 0, 0);
    const diffTime = targetDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Sıralı işlem listesi - useMemo ile cache'le
  const sortedTransactions = useMemo(() => {
    return [...transactions].sort((a, b) => {
      // Önce tarihe göre sırala (en yeni üstte)
      const dateComparison = new Date(b.date).getTime() - new Date(a.date).getTime();
      if (dateComparison !== 0) return dateComparison;
      
      // Aynı tarihteyse _id'ye göre sırala (en son eklenen üstte)
      return b._id.localeCompare(a._id);
    });
  }, [transactions]);

  const getRecentTransactions = () => {
    return sortedTransactions.slice(0, 3);
  };

  // Get upcoming transactions (next 14 days)
  const getUpcomingTransactions = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const fourteenDaysLater = new Date(today);
    fourteenDaysLater.setDate(today.getDate() + 14);

    return sortedTransactions.filter((transaction) => {
      const transactionDate = new Date(transaction.date);
      transactionDate.setHours(0, 0, 0, 0);
      return transactionDate > today && transactionDate <= fourteenDaysLater;
    });
  };

  // Get calendar days (next 14 days)
  const getCalendarDays = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      // Count transactions for this day
      const dayTransactions = getUpcomingTransactions().filter((transaction) => {
        const transactionDate = new Date(transaction.date);
        return (
          transactionDate.getDate() === date.getDate() &&
          transactionDate.getMonth() === date.getMonth() &&
          transactionDate.getFullYear() === date.getFullYear()
        );
      });
      
      days.push({
        date: date,
        dayName: date.toLocaleDateString('tr-TR', { weekday: 'short' }),
        dayNumber: date.getDate(),
        monthName: date.toLocaleDateString('tr-TR', { month: 'short' }),
        isToday: i === 0,
        transactionCount: dayTransactions.length,
        transactions: dayTransactions,
      });
    }
    
    return days;
  };

  const getCategoryBreakdown = () => {
    const categoryMap = new Map<string, number>();
    
    transactions.forEach((t) => {
      if (t.type === 'expense') {
        const current = categoryMap.get(t.category) || 0;
        categoryMap.set(t.category, current + t.amount);
      }
    });

    return Array.from(categoryMap.entries())
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);
  };

  const categoryColors: { [key: string]: string } = {
    'Market': 'bg-[#9bff23]',
    'Ulaşım': 'bg-gray-700',
    'Restoran': 'bg-gray-500',
    'Abonelik': 'bg-black',
    'Eğlence': 'bg-gray-600',
    'Sağlık': 'bg-gray-800',
    'Fatura': 'bg-gray-400',
    'Alışveriş': 'bg-gray-900',
  };

  const getCategoryColor = (category: string) => {
    return categoryColors[category] || 'bg-gray-500';
  };

  const getChartData = () => {
    const last7Days = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      date.setHours(0, 0, 0, 0);
      
      const dayTransactions = transactions.filter(t => {
        const tDate = new Date(t.date);
        tDate.setHours(0, 0, 0, 0);
        return tDate.getTime() === date.getTime();
      });
      
      const income = dayTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      
      const expense = dayTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
      
      last7Days.push({
        date: date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }),
        Gelir: income,
        Gider: expense,
      });
    }
    
    return last7Days;
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="text-sm font-medium text-gray-900 mb-2">{payload[0].payload.date}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <section>
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{getGreeting()}</h1>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        {/* Left: Spending Card */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            {/* Monthly Overview */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Bu Ay Özet</h2>
                <div className="text-base font-medium text-gray-600">
                  {new Date().toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' })}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
                {/* Income Card */}
                <div className="group relative bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border-2 border-green-200 hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
                  <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-t-2xl"></div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center shadow-lg">
                        <TrendingUp className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-base font-semibold text-gray-700">Gelir</span>
                    </div>
                    <div className="w-9 h-9 bg-green-100 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="w-5 h-5 text-green-600" />
                    </div>
                  </div>
                  
                  <p className="text-4xl font-bold text-green-600 mb-2">
                    {formatCurrency(summary.thisMonthIncome)}
                  </p>
                  
                  <div className="flex items-center space-x-1 text-sm text-green-700">
                    <TrendingUp className="w-4 h-4" />
                    <span>Bu ay toplam gelir</span>
                  </div>
                </div>

                {/* Expense Card */}
                <div className="group relative bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 border-2 border-gray-700 hover:shadow-xl hover:shadow-gray-900/50 hover:scale-[1.02] transition-all duration-300">
                  <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gray-700 to-gray-900 rounded-t-2xl"></div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gray-700 rounded-xl flex items-center justify-center shadow-lg">
                        <TrendingDown className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-base font-semibold text-gray-300">Gider</span>
                    </div>
                    <div className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                  
                  <p className="text-4xl font-bold text-white mb-2">
                    {formatCurrency(summary.thisMonthExpense)}
                  </p>
                  
                  {summary.difference !== 0 && (
                    <div className={`flex items-center space-x-1 text-sm ${
                      summary.difference > 0 ? 'text-orange-400' : 'text-green-400'
                    }`}>
                      {summary.difference > 0 ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span>
                        {summary.difference > 0 ? '+' : ''}{formatCurrency(summary.difference)} geçen aya göre
                      </span>
                    </div>
                  )}
                  {summary.difference === 0 && (
                    <div className="flex items-center space-x-1 text-sm text-gray-400">
                      <span>Bu ay toplam gider</span>
                    </div>
                  )}
                </div>

                {/* Net Card */}
                <div className={`group relative rounded-2xl p-8 border-2 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ${
                  summary.thisMonthNet >= 0 
                    ? 'bg-gradient-to-br from-[#9bff23]/20 to-green-50 border-[#9bff23]' 
                    : 'bg-gradient-to-br from-gray-100 to-gray-50 border-gray-300'
                }`}>
                  <div className={`absolute top-0 left-0 w-full h-2 rounded-t-2xl ${
                    summary.thisMonthNet >= 0 
                      ? 'bg-gradient-to-r from-[#9bff23] to-green-500' 
                      : 'bg-gradient-to-r from-gray-400 to-gray-600'
                  }`}></div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg ${
                        summary.thisMonthNet >= 0 
                          ? 'bg-[#9bff23]' 
                          : 'bg-gray-400'
                      }`}>
                        <Wallet className="w-6 h-6 text-black" />
                      </div>
                      <span className="text-base font-semibold text-gray-700">Net Bakiye</span>
                    </div>
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity ${
                      summary.thisMonthNet >= 0 
                        ? 'bg-[#9bff23]/30' 
                        : 'bg-gray-200'
                    }`}>
                      <ArrowRight className={`w-5 h-5 ${
                        summary.thisMonthNet >= 0 
                          ? 'text-black' 
                          : 'text-gray-600'
                      }`} />
                    </div>
                  </div>
                  
                  <p className={`text-4xl font-bold mb-2 ${
                    summary.thisMonthNet >= 0 ? 'text-black' : 'text-gray-900'
                  }`}>
                    {formatCurrency(summary.thisMonthNet)}
                  </p>
                  
                  <div className={`flex items-center space-x-1 text-sm ${
                    summary.thisMonthNet >= 0 ? 'text-green-700' : 'text-gray-600'
                  }`}>
                    {summary.thisMonthNet >= 0 ? (
                      <>
                        <TrendingUp className="w-4 h-4" />
                        <span>Pozitif bakiye</span>
                      </>
                    ) : (
                      <>
                        <TrendingDown className="w-4 h-4" />
                        <span>Negatif bakiye</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Chart Area - Real Data Chart */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6 mb-4">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-gray-800">Son 7 Gün</h4>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-gray-600">Gelir</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-gray-600">Gider</span>
                  </div>
                </div>
              </div>
              
              {transactions.length > 0 ? (
                <div style={{ width: '100%', height: '180px' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={getChartData()}>
                      <defs>
                        <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis 
                        dataKey="date" 
                        stroke="#6b7280" 
                        fontSize={12}
                        tickLine={false}
                      />
                      <YAxis 
                        stroke="#6b7280" 
                        fontSize={12}
                        tickLine={false}
                        tickFormatter={(value) => `₺${value}`}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Area 
                        type="monotone" 
                        dataKey="Gelir" 
                        stroke="#10b981" 
                        strokeWidth={2}
                        fillOpacity={1} 
                        fill="url(#colorIncome)" 
                      />
                      <Area 
                        type="monotone" 
                        dataKey="Gider" 
                        stroke="#ef4444" 
                        strokeWidth={2}
                        fillOpacity={1} 
                        fill="url(#colorExpense)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-[180px] flex items-center justify-center text-gray-500 text-sm">
                  İşlem ekleyince grafik burada görünecek
                </div>
              )}
            </div>

            {/* Recent Transactions */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">SON İŞLEMLER</h3>
                <div className="flex items-center gap-3">
                  <p className="text-sm text-gray-500">
                    Bu ay {summary.transactionCount} işlem yaptınız
                  </p>
                  <div className="relative" ref={addMenuRef}>
                    <button
                      onClick={() => setShowAddMenu(!showAddMenu)}
                      className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 font-medium text-sm"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Yeni İşlem</span>
                    </button>
                    
                    {showAddMenu && (
                      <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-2xl ring-1 ring-black ring-opacity-5 z-50 overflow-hidden animate-in slide-in-from-top-2 duration-200">
                        <div className="py-2">
                          <button
                            onClick={() => {
                              setShowAddMenu(false);
                              setIsManualModalOpen(true);
                            }}
                            className="w-full text-left px-4 py-3 text-sm font-medium text-gray-700 hover:bg-[#9bff23]/20 hover:text-black flex items-center gap-3 transition"
                          >
                            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-[#9bff23]/30">
                              <Keyboard className="w-4 h-4 text-gray-700" />
                            </div>
                            <span>Manuel İşlem Gir</span>
                          </button>
                          <button
                            onClick={() => {
                              setShowAddMenu(false);
                              setIsVisualModalOpen(true);
                            }}
                            className="w-full text-left px-4 py-3 text-sm font-medium text-gray-700 hover:bg-[#9bff23]/20 hover:text-black flex items-center gap-3 transition"
                          >
                            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-[#9bff23]/30">
                              <Camera className="w-4 h-4 text-gray-700" />
                            </div>
                            <span>Görsel Kullan</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {isLoading ? (
                  <div className="text-center py-8 text-gray-500">Yükleniyor...</div>
                ) : getRecentTransactions().length === 0 ? (
                  <div className="text-center py-8 text-gray-500">Henüz işlem yok</div>
                ) : (
                  getRecentTransactions().map((transaction) => {
                    const getCategoryIcon = (category: string) => {
                      const iconMap: { [key: string]: any } = {
                        'Yemek': Utensils,
                        'Dışarıda Yemek': Utensils,
                        'Alışveriş': ShoppingBag,
                        'Market': ShoppingBag,
                        'Kira': Home,
                        'Fatura': Home,
                        'Ulaşım': Car,
                        'Maaş': Briefcase,
                        'Sağlık': Heart,
                        'Yatırım': TrendingUp,
                        'Kredi Kartı': CreditCard,
                        'Diğer': Wallet,
                      };
                      return iconMap[category] || Wallet;
                    };
                    
                    const IconComponent = getCategoryIcon(transaction.category);
                    
                    // Check if transaction is in the future
                    const transactionDate = new Date(transaction.date);
                    transactionDate.setHours(0, 0, 0, 0);
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    const isFuture = transactionDate > today;
                    
                    return (
                      <div
                        key={transaction._id}
                        className="group bg-white hover:bg-gray-50 border border-gray-100 rounded-2xl p-4 transition-all duration-200 hover:shadow-md cursor-pointer"
                      >
                        <div className="flex items-center justify-between">
                          {/* Left Side - Icon & Details */}
                          <div className="flex items-center space-x-3 flex-1 min-w-0">
                            {/* Icon */}
                            <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-black">
                              <IconComponent className="w-5 h-5 text-white" />
                            </div>

                            {/* Title & Subtitle */}
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-gray-900 truncate">{transaction.category}</p>
                              {transaction.description && (
                                <p className="text-sm text-gray-500 truncate">{transaction.description}</p>
                              )}
                            </div>
                          </div>

                          {/* Right Side - Amount & Time */}
                          <div className="flex items-center space-x-2">
                            <div className="text-right">
                              <div className="flex items-center space-x-2">
                                <span className={`font-semibold ${
                                  transaction.type === 'income' ? 'text-[#9bff23]' : 'text-[#FB0000]'
                                }`}>
                                  {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                                </span>
                                {isFuture && (
                                  <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium whitespace-nowrap">
                                    İleri Tarihli
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-gray-500">
                                {new Date(transaction.date).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition flex-shrink-0" />
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Accounts & Coming Up */}
        <div className="space-y-6">
          {/* Accounts */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">HESAPLAR</h3>
              <button 
                onClick={onRefresh}
                className="flex items-center space-x-1 text-xs text-gray-500 hover:text-gray-700"
              >
                <RefreshCw className="w-3 h-3" />
                <span>5 saat önce</span>
              </button>
            </div>

            <div className="space-y-3">
              {/* Credit Cards */}
              <div className="border-b border-gray-100 pb-3">
                <button 
                  className="w-full flex items-center justify-between hover:bg-gray-50 rounded-lg p-2 transition"
                  onClick={() => setExpandedAccount(expandedAccount === 'credit' ? null : 'credit')}
                >
                  <div className="flex items-center space-x-3">
                    <CreditCard className="w-5 h-5 text-gray-700" />
                    <span className="font-medium text-gray-700">Kredi Kartları</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-900 font-semibold">{formatCurrency(accountTotals.credit)}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${
                      expandedAccount === 'credit' ? 'rotate-180' : ''
                    }`} />
                  </div>
                </button>
                
                {/* Sub-accounts */}
                {expandedAccount === 'credit' && (
                  <div className="mt-3 space-y-2 animate-in slide-in-from-top-2 duration-200">
                    {accounts
                      .filter((acc: any) => acc.type === 'credit')
                      .map((acc: any, index: number) => (
                        <div 
                          key={acc.id} 
                          className="ml-4 mr-2 p-3 bg-gradient-to-r from-purple-50 to-white border border-purple-100 rounded-xl hover:shadow-md hover:border-purple-200 transition-all duration-200 group cursor-pointer"
                          style={{ animationDelay: `${index * 50}ms` }}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                                <CreditCard className="w-4 h-4 text-purple-600" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900 text-sm">{acc.name}</p>
                                <p className="text-xs text-gray-500">
                                  •••• {Math.floor(Math.random() * 10000).toString().padStart(4, '0')}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-gray-900">
                                {acc.currency === 'TRY' ? '₺' : acc.currency === 'USD' ? '$' : acc.currency === 'EUR' ? '€' : '£'}
                                {acc.balance.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </p>
                              <p className="text-xs text-purple-600 font-medium">{acc.currency}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    }
                  </div>
                )}
              </div>

              {/* Bank Accounts */}
              <div className="border-b border-gray-100 pb-3">
                <button 
                  className="w-full flex items-center justify-between hover:bg-gray-50 rounded-lg p-2 transition"
                  onClick={() => setExpandedAccount(expandedAccount === 'bank' ? null : 'bank')}
                >
                  <div className="flex items-center space-x-3">
                    <Building2 className="w-5 h-5 text-gray-900" />
                    <span className="font-medium text-gray-700">Banka Hesapları</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-900 font-semibold">{formatCurrency(accountTotals.bank)}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${
                      expandedAccount === 'bank' ? 'rotate-180' : ''
                    }`} />
                  </div>
                </button>
                
                {/* Sub-accounts */}
                {expandedAccount === 'bank' && (
                  <div className="mt-3 space-y-2 animate-in slide-in-from-top-2 duration-200">
                    {accounts
                      .filter((acc: any) => acc.type === 'bank')
                      .map((acc: any, index: number) => (
                        <div 
                          key={acc.id} 
                          className="ml-4 mr-2 p-3 bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-xl hover:shadow-md hover:border-gray-300 transition-all duration-200 group cursor-pointer"
                          style={{ animationDelay: `${index * 50}ms` }}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                                <Building2 className="w-4 h-4 text-gray-700" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900 text-sm">{acc.name}</p>
                                <p className="text-xs text-gray-500">
                                  TR{Math.floor(Math.random() * 100000000).toString().padStart(8, '0')}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-gray-900">
                                {acc.currency === 'TRY' ? '₺' : acc.currency === 'USD' ? '$' : acc.currency === 'EUR' ? '€' : '£'}
                                {acc.balance.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </p>
                              <p className="text-xs text-gray-600 font-medium">{acc.currency}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    }
                  </div>
                )}
              </div>

              {/* Savings */}
              <div className="border-b border-gray-100 pb-3">
                <button 
                  className="w-full flex items-center justify-between hover:bg-gray-50 rounded-lg p-2 transition"
                  onClick={() => setExpandedAccount(expandedAccount === 'savings' ? null : 'savings')}
                >
                  <div className="flex items-center space-x-3">
                    <PiggyBank className="w-5 h-5 text-gray-600" />
                    <span className="font-medium text-gray-700">Birikim Hesapları</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-900 font-semibold">{formatCurrency(accountTotals.savings)}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${
                      expandedAccount === 'savings' ? 'rotate-180' : ''
                    }`} />
                  </div>
                </button>
                
                {/* Sub-accounts */}
                {expandedAccount === 'savings' && (
                  <div className="mt-3 space-y-2 animate-in slide-in-from-top-2 duration-200">
                    {accounts
                      .filter((acc: any) => acc.type === 'savings')
                      .map((acc: any, index: number) => (
                        <div 
                          key={acc.id} 
                          className="ml-4 mr-2 p-3 bg-gradient-to-r from-pink-50 to-white border border-pink-100 rounded-xl hover:shadow-md hover:border-pink-200 transition-all duration-200 group cursor-pointer"
                          style={{ animationDelay: `${index * 50}ms` }}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 rounded-lg bg-pink-100 flex items-center justify-center">
                                <PiggyBank className="w-4 h-4 text-pink-600" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900 text-sm">{acc.name}</p>
                                <p className="text-xs text-gray-500">
                                  Vadeli • {Math.floor(Math.random() * 12 + 1)} ay
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-gray-900">
                                {acc.currency === 'TRY' ? '₺' : acc.currency === 'USD' ? '$' : acc.currency === 'EUR' ? '€' : '£'}
                                {acc.balance.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </p>
                              <p className="text-xs text-pink-600 font-medium">{acc.currency}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    }
                  </div>
                )}
              </div>

              {/* Investments */}
              <div>
                <button 
                  className="w-full flex items-center justify-between hover:bg-gray-50 rounded-lg p-2 transition"
                  onClick={() => setExpandedAccount(expandedAccount === 'investment' ? null : 'investment')}
                >
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="w-5 h-5 text-black" />
                    <span className="font-medium text-gray-700">Yatırım Hesapları</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-900 font-semibold">{formatCurrency(accountTotals.investment)}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${
                      expandedAccount === 'investment' ? 'rotate-180' : ''
                    }`} />
                  </div>
                </button>
                
                {/* Sub-accounts */}
                {expandedAccount === 'investment' && (
                  <div className="mt-3 space-y-2 animate-in slide-in-from-top-2 duration-200">
                    {accounts
                      .filter((acc: any) => acc.type === 'investment')
                      .map((acc: any, index: number) => {
                        // For crypto investments, calculate value based on price * amount
                        let amountInTRY;
                        let amountLabel = '';
                        
                        if (acc.investmentType === 'crypto' && acc.investmentName) {
                          // Get crypto price in USD
                          const cryptoPriceUSD = getCryptoPrice(acc.investmentName);
                          // Calculate value in USD (amount * price)
                          const valueInUSD = acc.balance * cryptoPriceUSD;
                          // Convert to TRY
                          amountInTRY = valueInUSD * exchangeRates.USD;
                          // Show amount of crypto
                          amountLabel = `${acc.balance.toLocaleString('tr-TR', { minimumFractionDigits: 4, maximumFractionDigits: 8 })} ${acc.investmentName}`;
                        } else {
                          // Regular investment account
                          amountInTRY = convertToTRY(acc.balance, acc.currency);
                          if (acc.currency !== 'TRY') {
                            amountLabel = `${acc.currency === 'USD' ? '$' : acc.currency === 'EUR' ? '€' : '£'}${acc.balance.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
                          }
                        }
                        
                        return (
                          <div 
                            key={acc.id} 
                            className="ml-4 mr-2 p-3 bg-gradient-to-r from-blue-50 to-white border border-blue-100 rounded-xl hover:shadow-md hover:border-blue-200 transition-all duration-200 group cursor-pointer"
                            style={{ animationDelay: `${index * 50}ms` }}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                                  {acc.investmentType === 'crypto' ? (
                                    <Bitcoin className="w-4 h-4 text-orange-500" />
                                  ) : (
                                    <TrendingUp className="w-4 h-4 text-blue-600" />
                                  )}
                                </div>
                                <div>
                                  <p className="font-medium text-gray-900 text-sm">{acc.name}</p>
                                  {amountLabel && (
                                    <p className="text-xs text-gray-500">
                                      {amountLabel}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="font-bold text-gray-900">
                                  ₺{amountInTRY.toLocaleString('tr-TR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                                </p>
                                <p className="text-xs text-blue-600 font-medium">
                                  {acc.investmentType === 'crypto' ? 'Kripto' : acc.currency}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    }
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Coming Up */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-3">YAKLAŞAN ÖDEMELER</h3>
            
            <p className="text-sm text-[#6366f1] mb-5">
              {getUpcomingTransactions().length > 0 
                ? `Önümüzdeki 14 gün içinde ${getUpcomingTransactions().length} planlanmış işlem var`
                : 'Önümüzdeki 14 gün içinde planlanmış işlem yok'
              }
            </p>

            {/* 14-Day Calendar */}
            <div className="grid grid-cols-7 gap-2">
              {getCalendarDays().map((day, index) => {
                const hasTransaction = day.transactionCount > 0;
                const isSelected = selectedDay && 
                  day.date.getDate() === selectedDay.getDate() &&
                  day.date.getMonth() === selectedDay.getMonth() &&
                  day.date.getFullYear() === selectedDay.getFullYear();
                
                return (
                  <div
                    key={index}
                    className={`relative p-2 rounded-xl text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#9bff23] text-black shadow-lg ring-2 ring-[#9bff23] ring-offset-2'
                        : day.isToday 
                        ? 'bg-[#6366f1] text-white shadow-md' 
                        : hasTransaction
                        ? 'bg-purple-50 border border-purple-200 hover:bg-purple-100'
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedDay(day.date)}
                  >
                    <div className={`text-xs mb-1 ${
                      isSelected ? 'text-black/70' : day.isToday ? 'text-white/80' : 'text-gray-500'
                    }`}>
                      {day.dayName}
                    </div>
                    <div className={`font-semibold ${
                      isSelected ? 'text-black' : day.isToday ? 'text-white' : hasTransaction ? 'text-purple-700' : 'text-gray-900'
                    }`}>
                      {day.dayNumber}
                    </div>
                    
                    {/* Transaction Count Badge */}
                    {hasTransaction && !day.isToday && !isSelected && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-purple-600 text-white text-xs rounded-full flex items-center justify-center">
                        {day.transactionCount}
                      </div>
                    )}
                    
                    {/* Today Indicator */}
                    {day.isToday && !isSelected && (
                      <div className="w-1 h-1 bg-white rounded-full mx-auto mt-1"></div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Selected Day Transactions */}
            {selectedDay && (
              <div className="mt-6 pt-6 border-t border-gray-200 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">
                    {selectedDay.toLocaleDateString('tr-TR', { 
                      day: 'numeric', 
                      month: 'long',
                      year: 'numeric' 
                    })}
                  </h4>
                  <button 
                    onClick={() => setSelectedDay(null)}
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>
                </div>

                {(() => {
                  const dayTransactions = getUpcomingTransactions().filter((transaction) => {
                    const transactionDate = new Date(transaction.date);
                    return (
                      transactionDate.getDate() === selectedDay.getDate() &&
                      transactionDate.getMonth() === selectedDay.getMonth() &&
                      transactionDate.getFullYear() === selectedDay.getFullYear()
                    );
                  });

                  if (dayTransactions.length === 0) {
                    return (
                      <div className="text-center py-6 bg-gray-50 rounded-xl">
                        <p className="text-sm text-gray-500">Bu günde işlem yok</p>
                      </div>
                    );
                  }

                  return (
                    <div className="space-y-2">
                      {dayTransactions.map((transaction) => {
                        const getCategoryIcon = (category: string) => {
                          const iconMap: { [key: string]: any } = {
                            'Yemek': Utensils,
                            'Dışarıda Yemek': Utensils,
                            'Alışveriş': ShoppingBag,
                            'Market': ShoppingBag,
                            'Kira': Home,
                            'Fatura': Home,
                            'Ulaşım': Car,
                            'Maaş': Briefcase,
                            'Sağlık': Heart,
                            'Yatırım': TrendingUp,
                            'Kredi Kartı': CreditCard,
                            'Diğer': Wallet,
                          };
                          return iconMap[category] || Wallet;
                        };

                        const IconComponent = getCategoryIcon(transaction.category);

                        return (
                          <div
                            key={transaction._id}
                            className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition"
                          >
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                <IconComponent className="w-4 h-4 text-white" />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-900">{transaction.category}</p>
                                {transaction.description && (
                                  <p className="text-xs text-gray-500">{transaction.description}</p>
                                )}
                              </div>
                            </div>
                            <div className="text-right">
                              <span className={`text-sm font-semibold ${
                                transaction.type === 'income' ? 'text-[#9bff23]' : 'text-[#FB0000]'
                              }`}>
                                {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                              </span>
                              <p className="text-xs text-gray-500">
                                {new Date(transaction.date).toLocaleTimeString('tr-TR', { 
                                  hour: '2-digit', 
                                  minute: '2-digit' 
                                })}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* All Transactions & Category Breakdown */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* All Transactions */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-gray-900">TÜM İŞLEMLER</h3>
            <button
              onClick={() => onNavigate?.('budget')}
              className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
            >
              Tümünü Gör
            </button>
          </div>

          <div className="space-y-2 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
            {isLoading ? (
              <div className="text-center py-12 text-gray-500">Yükleniyor...</div>
            ) : transactions.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500 mb-2">Henüz işlem yok</p>
                <p className="text-sm text-gray-400">Sağ alttaki + butonuna tıklayarak yeni işlem ekleyin</p>
              </div>
            ) : (
              sortedTransactions.map((transaction) => {
                const getCategoryIcon = (category: string) => {
                  const iconMap: { [key: string]: any } = {
                    'Yemek': Utensils,
                    'Dışarıda Yemek': Utensils,
                    'Alışveriş': ShoppingBag,
                    'Market': ShoppingBag,
                    'Kira': Home,
                    'Fatura': Home,
                    'Ulaşım': Car,
                    'Maaş': Briefcase,
                    'Sağlık': Heart,
                    'Yatırım': TrendingUp,
                    'Kredi Kartı': CreditCard,
                    'Diğer': Wallet,
                  };
                  return iconMap[category] || Wallet;
                };
                
                const IconComponent = getCategoryIcon(transaction.category);
                
                // Check if transaction is in the future
                const transactionDate = new Date(transaction.date);
                transactionDate.setHours(0, 0, 0, 0);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const isFuture = transactionDate > today;
                
                return (
                  <div
                    key={transaction._id}
                    className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition group"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{transaction.category}</p>
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <span>
                            {new Date(transaction.date).toLocaleDateString('tr-TR', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric',
                            })}
                          </span>
                          {transaction.description && (
                            <>
                              <span>•</span>
                              <span>{transaction.description}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          <span
                            className={`font-semibold ${
                              transaction.type === 'income' ? 'text-[#9bff23]' : 'text-[#FB0000]'
                            }`}
                          >
                            {transaction.type === 'income' ? '+' : '-'}
                            {formatCurrency(transaction.amount)}
                          </span>
                          {isFuture && (
                            <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium whitespace-nowrap">
                              İleri Tarihli
                            </span>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition" />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-6">KATEGORİ DAĞILIMI</h3>

          {getCategoryBreakdown().length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 text-sm">Henüz kategori verisi yok</p>
            </div>
          ) : (
            <div className="space-y-4">
              {getCategoryBreakdown().map((item) => {
                const percentage = summary.totalExpense > 0 
                  ? (item.amount / summary.totalExpense) * 100 
                  : 0;
                
                return (
                  <div key={item.category}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 ${getCategoryColor(item.category)} rounded-full`}></div>
                        <span className="text-sm font-medium text-gray-700">{item.category}</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div
                        className={`${getCategoryColor(item.category)} h-2 rounded-full transition-all duration-500`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{percentage.toFixed(1)}% toplam harcamadan</p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Total Summary */}
          {summary.totalExpense > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Toplam Harcama</span>
                <span className="font-bold text-gray-900">{formatCurrency(summary.totalExpense)}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {isManualModalOpen && (
        <ManualTransactionModal
          onClose={() => setIsManualModalOpen(false)}
          onSuccess={() => {
            setIsManualModalOpen(false);
            onRefresh();
          }}
        />
      )}
      {isVisualModalOpen && (
        <VisualTransactionModal
          onClose={() => setIsVisualModalOpen(false)}
          onSuccess={() => {
            setIsVisualModalOpen(false);
            onRefresh();
          }}
        />
      )}
    </section>
  );
}