import { useState, useEffect } from 'react';
import { CreditCard, PiggyBank, Plus, TrendingUp, Eye, EyeOff, MoreVertical, Edit2, Trash2, Building2, ChevronDown, Bitcoin, PieChart as PieChartIcon, BarChart3 } from 'lucide-react';
import AddAccountModal from './AddAccountModal';
import { getCryptoPrice, formatUSD } from '../utils/cryptoPrices';
import { getAccounts, saveAccounts } from '../utils/api';
import { getSession } from '../utils/supabase/client';

type Account = {
  _id: string;
  name: string;
  type: 'credit' | 'bank' | 'savings' | 'investment';
  balance: number;
  currency: 'TRY' | 'USD' | 'EUR' | 'GBP' | 'MKD';
  color: string;
  lastUpdate: string;
  // Credit card specific fields
  currentStatement?: number; // Current statement period expenses
  statementDate?: string; // Statement cut-off date
  dueDate?: string; // Payment due date
  // Investment specific fields
  investmentType?: 'crypto' | 'fund' | 'stock';
  investmentName?: string;
};

type AccountType = 'credit' | 'bank' | 'savings' | 'investment';

// Load accounts from Supabase or localStorage
const loadAccounts = async (): Promise<Account[]> => {
  try {
    const { session } = await getSession();
    
    if (!session) {
      // Demo mode - load from localStorage
      const stored = localStorage.getItem('finpraAccounts');
      if (stored) {
        const accounts = JSON.parse(stored);
        const validAccounts = accounts.filter((account: Account) => 
          ['credit', 'bank', 'savings', 'investment'].includes(account.type)
        );
        
        if (validAccounts.length !== accounts.length) {
          localStorage.setItem('finpraAccounts', JSON.stringify(validAccounts));
        }
        
        return validAccounts;
      }
      // Return default demo accounts for demo mode
      return getDefaultAccounts();
    }

    // Load from Supabase
    const accounts = await getAccounts();
    
    if (accounts.length === 0) {
      // First time user - return defaults
      return getDefaultAccounts();
    }
    
    return accounts;
  } catch (error) {
    console.error('Error loading accounts:', error);
    // Fallback to localStorage
    const stored = localStorage.getItem('finpraAccounts');
    return stored ? JSON.parse(stored) : getDefaultAccounts();
  }
};

const getDefaultAccounts = (): Account[] => {
  return [
    {
      _id: '1',
      name: 'Akbank Vadesiz',
      type: 'bank',
      balance: 12500.50,
      currency: 'TRY',
      color: 'bg-blue-500',
      lastUpdate: '2 saat önce',
    },
    {
      _id: '2',
      name: 'Garanti BBVA Bonus',
      type: 'credit',
      balance: 8500,
      currency: 'TRY',
      color: 'bg-red-500',
      lastUpdate: '1 saat önce',
      currentStatement: 6200,
      statementDate: '2025-12-01',
      dueDate: '2025-12-15',
    },
    {
      _id: '3',
      name: 'Yatırım Hesabı',
      type: 'investment',
      balance: 0.5,
      currency: 'USD',
      color: 'bg-purple-500',
      lastUpdate: '3 saat önce',
      investmentType: 'crypto',
      investmentName: 'Bitcoin',
    },
    {
      _id: '4',
      name: 'Acil Durum Fonu',
      type: 'savings',
      balance: 15000,
      currency: 'TRY',
      color: 'bg-orange-500',
      lastUpdate: '1 hafta önce',
    },
  ];
};

export default function Accounts() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [showBalances, setShowBalances] = useState(true);
  const [showAddModal, setShowAddModal] = useState<AccountType | null>(null);
  const [expandedCategory, setExpandedCategory] = useState<AccountType | null>('credit');
  const [expandedInvestmentDetails, setExpandedInvestmentDetails] = useState<{ [key: string]: boolean }>({});
  const [expandedCryptoSummary, setExpandedCryptoSummary] = useState(false);
  const [expandedInvestmentType, setExpandedInvestmentType] = useState<{ [key: string]: boolean }>({});
  const [isLoading, setIsLoading] = useState(true);

  // Load accounts on mount
  useEffect(() => {
    loadAccountsData();
  }, []);

  const loadAccountsData = async () => {
    setIsLoading(true);
    try {
      const data = await loadAccounts();
      setAccounts(data);
    } catch (error) {
      console.error('Error loading accounts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Save accounts to Supabase or localStorage
  const persistAccounts = async (updatedAccounts: Account[]) => {
    try {
      const { session } = await getSession();
      
      if (!session) {
        // Demo mode - save to localStorage
        localStorage.setItem('finpraAccounts', JSON.stringify(updatedAccounts));
        window.dispatchEvent(new Event('accountsUpdated'));
        return;
      }

      // Save to Supabase
      await saveAccounts(updatedAccounts);
      window.dispatchEvent(new Event('accountsUpdated'));
    } catch (error) {
      console.error('Error saving accounts:', error);
      // Fallback to localStorage
      localStorage.setItem('finpraAccounts', JSON.stringify(updatedAccounts));
      window.dispatchEvent(new Event('accountsUpdated'));
    }
  };

  const formatCurrency = (amount: number, currency: string) => {
    const symbols: { [key: string]: string } = {
      TRY: '₺',
      USD: '$',
      EUR: '€',
      GBP: '£',
      MKD: 'ден',
    };
    
    return `${symbols[currency] || ''}${showBalances ? amount.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '••••'}`;
  };

  const getAccountIcon = (type: string) => {
    switch (type) {
      case 'credit':
        return <CreditCard className="w-6 h-6" />;
      case 'bank':
        return <Building2 className="w-6 h-6" />;
      case 'savings':
        return <PiggyBank className="w-6 h-6" />;
      case 'investment':
        return <TrendingUp className="w-6 h-6" />;
      default:
        return <Building2 className="w-6 h-6" />;
    }
  };

  const getInvestmentIcon = (investmentType?: string) => {
    switch (investmentType) {
      case 'crypto':
        return <Bitcoin className="w-5 h-5" />;
      case 'fund':
        return <PieChartIcon className="w-5 h-5" />;
      case 'stock':
        return <BarChart3 className="w-5 h-5" />;
      default:
        return null;
    }
  };

  const getInvestmentTypeName = (investmentType?: string) => {
    switch (investmentType) {
      case 'crypto':
        return 'Kripto';
      case 'fund':
        return 'Fon';
      case 'stock':
        return 'Hisse';
      default:
        return '';
    }
  };

  const getInvestmentColor = (investmentType?: string) => {
    switch (investmentType) {
      case 'crypto':
        return { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200' };
      case 'fund':
        return { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200' };
      case 'stock':
        return { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' };
      default:
        return { bg: 'bg-gray-50', text: 'text-gray-600', border: 'border-gray-200' };
    }
  };

  const getAccountTypeName = (type: string) => {
    switch (type) {
      case 'credit':
        return 'Kredi Kartı';
      case 'bank':
        return 'Banka Hesabı';
      case 'savings':
        return 'Birikim Hesabı';
      case 'investment':
        return 'Yatırım Hesabı';
      default:
        return 'Hesap';
    }
  };

  const calculateTotalBalance = () => {
    // Convert all to TRY for total (simplified - you'd use real exchange rates)
    const exchangeRates: { [key: string]: number } = {
      TRY: 1,
      USD: 34.50,
      EUR: 37.20,
      GBP: 43.80,
      MKD: 1.95,
    };

    const total = accounts.reduce((sum, account) => {
      let amount;
      
      // For crypto investments, calculate USD value first, then convert to TRY
      if (account.type === 'investment' && account.investmentType === 'crypto' && account.investmentName) {
        const usdValue = account.balance * getCryptoPrice(account.investmentName);
        amount = usdValue * exchangeRates['USD'];
      } else {
        // Regular account balance conversion
        amount = account.balance * exchangeRates[account.currency];
      }
      
      // Credit cards are negative (debt/liability)
      return sum + (account.type === 'credit' ? -amount : amount);
    }, 0);

    return total;
  };

  const calculateCryptoTotalUSD = () => {
    return accounts
      .filter(a => a.type === 'investment' && a.investmentType === 'crypto' && a.investmentName)
      .reduce((sum, account) => {
        const usdValue = account.balance * getCryptoPrice(account.investmentName!);
        return sum + usdValue;
      }, 0);
  };

  const calculateCryptoTotalTRY = () => {
    return calculateCryptoTotalUSD() * 34.50;
  };

  const handleAccountAdded = (newAccount: Account) => {
    setAccounts(prev => [...prev, newAccount]);
    persistAccounts([...accounts, newAccount]);
  };

  const handleDeleteAccount = (accountId: string) => {
    if (window.confirm('Bu hesabı silmek istediğinize emin misiniz?')) {
      const updatedAccounts = accounts.filter(acc => acc._id !== accountId);
      setAccounts(updatedAccounts);
      persistAccounts(updatedAccounts);
    }
  };

  const handleEditAccount = (accountId: string) => {
    // TODO: Edit functionality will be implemented
    alert('Düzenleme özelliği yakında eklenecek!');
  };

  // Group accounts by type
  const groupedAccounts = {
    credit: accounts.filter(a => a.type === 'credit'),
    bank: accounts.filter(a => a.type === 'bank'),
    savings: accounts.filter(a => a.type === 'savings'),
    investment: accounts.filter(a => a.type === 'investment'),
  };

  const categoryConfig = [
    {
      type: 'credit' as const,
      title: 'Kredi Kartları',
      icon: <CreditCard className="w-6 h-6" />,
      color: 'red',
      bgColor: 'bg-red-50',
      iconColor: 'text-[#FB0000]',
      borderColor: 'border-red-200',
    },
    {
      type: 'bank' as const,
      title: 'Banka Hesapları',
      icon: <Building2 className="w-6 h-6" />,
      color: 'gray',
      bgColor: 'bg-gray-50',
      iconColor: 'text-[#535353]',
      borderColor: 'border-gray-300',
    },
    {
      type: 'savings' as const,
      title: 'Birikim Hesapları',
      icon: <PiggyBank className="w-6 h-6" />,
      color: 'lime',
      bgColor: 'bg-lime-50',
      iconColor: 'text-[#9bff23]',
      borderColor: 'border-lime-200',
    },
    {
      type: 'investment' as const,
      title: 'Yatırım Hesapları',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'black',
      bgColor: 'bg-gray-100',
      iconColor: 'text-black',
      borderColor: 'border-gray-400',
    },
  ];

  const calculateCategoryTotal = (type: string) => {
    const exchangeRates: { [key: string]: number } = {
      TRY: 1,
      USD: 34.50,
      EUR: 37.20,
      GBP: 43.80,
      MKD: 1.95,
    };

    const total = accounts
      .filter(a => a.type === type)
      .reduce((sum, account) => {
        let amount;
        
        // For crypto investments, calculate USD value first, then convert to TRY
        if (account.type === 'investment' && account.investmentType === 'crypto' && account.investmentName) {
          const usdValue = account.balance * getCryptoPrice(account.investmentName);
          amount = usdValue * exchangeRates['USD'];
        } else {
          // Regular account balance conversion
          amount = account.balance * exchangeRates[account.currency];
        }
        
        return sum + amount;
      }, 0);

    // Credit cards should be shown as negative (debt)
    return type === 'credit' ? -total : total;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Hesaplarım</h1>
          <p className="text-gray-600 mt-1">Tüm finansal hesaplarınızı bir arada yönetin</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowBalances(!showBalances)}
            className="p-3 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 transition"
          >
            {showBalances ? (
              <Eye className="w-5 h-5 text-gray-600" />
            ) : (
              <EyeOff className="w-5 h-5 text-gray-600" />
            )}
          </button>
          <button
            onClick={() => setShowAddModal('credit')}
            className="flex items-center space-x-2 px-4 py-3 bg-[#FB0000] text-white rounded-xl hover:bg-[#d00000] transition"
          >
            <Plus className="w-5 h-5" />
            <span className="font-semibold">Hesap Ekle</span>
          </button>
        </div>
      </div>

      {/* Total Balance Card */}
      <div className="bg-gradient-to-br from-black to-[#535353] rounded-3xl p-8 text-white shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <p className="text-[#D2D2D2]">Toplam Bakiye</p>
          <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <Building2 className="w-6 h-6" />
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-5xl font-bold">
            {formatCurrency(calculateTotalBalance(), 'TRY')}
          </h2>
          <p className="text-[#D2D2D2]">{accounts.length} hesap</p>
        </div>
        
        {/* Crypto Holdings Breakdown */}
        {calculateCryptoTotalUSD() > 0 && showBalances && (
          <div className="mt-6 pt-6 border-t border-white/20">
            {!expandedCryptoSummary ? (
              // Compact Summary
              <button
                onClick={() => setExpandedCryptoSummary(true)}
                className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#9bff23]/20 rounded-lg flex items-center justify-center">
                    <Bitcoin className="w-5 h-5 text-[#9bff23]" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm text-[#D2D2D2] mb-1">Kripto Varlıklar</p>
                    <div className="flex items-center space-x-3">
                      <span className="font-bold text-white">
                        {formatUSD(calculateCryptoTotalUSD())}
                      </span>
                      <span className="text-xs text-[#D2D2D2]">•</span>
                      <span className="font-bold text-[#D2D2D2]">
                        ₺{calculateCryptoTotalTRY().toLocaleString('tr-TR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-[#9bff23] rounded-full animate-pulse"></div>
                    <span className="text-xs text-[#D2D2D2]">Canlı</span>
                  </div>
                  <ChevronDown className="w-5 h-5 text-[#D2D2D2] group-hover:text-white transition" />
                </div>
              </button>
            ) : (
              // Detailed Breakdown
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Bitcoin className="w-5 h-5 text-[#9bff23]" />
                    <p className="text-sm text-[#D2D2D2]">Kripto Varlıklar</p>
                  </div>
                  <button
                    onClick={() => setExpandedCryptoSummary(false)}
                    className="p-2 hover:bg-white/10 rounded-lg transition group"
                  >
                    <ChevronDown className="w-5 h-5 text-[#D2D2D2] group-hover:text-white transition rotate-180" />
                  </button>
                </div>
                <div className="flex items-center space-x-2 mb-3">
                  <div className="w-2 h-2 bg-[#9bff23] rounded-full animate-pulse"></div>
                  <span className="text-xs text-[#D2D2D2]">Canlı</span>
                </div>
                <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-xs text-[#D2D2D2] mb-1">USD Değeri</p>
                    <p className="text-2xl font-bold text-[#9bff23]">
                      {formatUSD(calculateCryptoTotalUSD())}
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-xs text-[#D2D2D2] mb-1">TRY Değeri</p>
                    <p className="text-2xl font-bold text-white">
                      ₺{calculateCryptoTotalTRY().toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Accounts Grid */}
      <div className="space-y-6">
        {categoryConfig.map(category => {
          const categoryAccounts = groupedAccounts[category.type];
          const isExpanded = expandedCategory === category.type;
          
          return (
            <div key={category.type} className="space-y-4">
              {/* Category Header - Clickable */}
              <button
                onClick={() => setExpandedCategory(isExpanded ? null : category.type)}
                className={`w-full ${category.bgColor} ${category.borderColor} border-2 rounded-2xl p-4 transition-all hover:shadow-md`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 bg-white rounded-xl flex items-center justify-center ${category.iconColor}`}>
                      {category.icon}
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold text-gray-900">{category.title}</h3>
                      <p className="text-sm text-gray-600">
                        {categoryAccounts.length} hesap
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-xs text-gray-600 mb-1">Toplam Bakiye</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {formatCurrency(calculateCategoryTotal(category.type), 'TRY')}
                      </p>
                    </div>
                    <ChevronDown 
                      className={`w-6 h-6 text-gray-600 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </div>
                </div>
              </button>

              {/* Category Accounts - Collapsible */}
              {isExpanded && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 animate-in fade-in slide-in-from-top-2 duration-300">
                  {categoryAccounts.length > 0 ? (
                    categoryAccounts.map((account) => (
                      <div
                        key={account._id}
                        className="bg-white rounded-2xl p-5 border border-gray-200 hover:shadow-lg transition-all group"
                      >
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className={`${account.color} w-10 h-10 rounded-xl flex items-center justify-center text-white`}>
                              {getAccountIcon(account.type)}
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{account.name}</h4>
                              <p className="text-xs text-gray-500">{account.currency}</p>
                            </div>
                          </div>
                          <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-gray-100 rounded-lg">
                            <MoreVertical className="w-4 h-4 text-gray-400" />
                          </button>
                        </div>

                        <div className="space-y-3">
                          {account.type === 'credit' ? (
                            // Credit Card specific layout
                            <>
                              <div className="grid grid-cols-2 gap-3">
                                <div className="bg-red-50 rounded-lg p-3">
                                  <p className="text-xs text-gray-600 mb-1">Güncel Ekstre</p>
                                  <p className="font-bold text-gray-900">
                                    {formatCurrency(account.currentStatement || 0, account.currency)}
                                  </p>
                                </div>
                                <div className="bg-purple-50 rounded-lg p-3">
                                  <p className="text-xs text-gray-600 mb-1">İleri Tarihli</p>
                                  <p className="font-bold text-gray-900">
                                    {formatCurrency(account.balance - (account.currentStatement || 0), account.currency)}
                                  </p>
                                </div>
                              </div>
                              <div className="bg-gradient-to-r from-red-100 to-red-50 rounded-lg p-3 border border-red-200">
                                <p className="text-xs text-gray-600 mb-1">Toplam Borç</p>
                                <p className="text-2xl font-bold text-[#FB0000]">
                                  {formatCurrency(account.balance, account.currency)}
                                </p>
                              </div>
                              {/* Credit Card Dates */}
                              <div className="grid grid-cols-2 gap-3 pt-2">
                                <div className="flex items-center space-x-2">
                                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                                  <div>
                                    <p className="text-xs text-gray-500">Ekstre Kesim</p>
                                    <p className="text-xs font-semibold text-gray-700">
                                      {account.statementDate 
                                        ? new Date(account.statementDate).toLocaleDateString('tr-TR', { day: '2-digit', month: 'short', year: 'numeric' })
                                        : '-'}
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <div className="w-2 h-2 rounded-full bg-[#FB0000]"></div>
                                  <div>
                                    <p className="text-xs text-gray-500">Son Ödeme</p>
                                    <p className="text-xs font-semibold text-gray-700">
                                      {account.dueDate 
                                        ? new Date(account.dueDate).toLocaleDateString('tr-TR', { day: '2-digit', month: 'short', year: 'numeric' })
                                        : '-'}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : account.type === 'investment' ? (
                            // Investment specific layout - Simple
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Miktar</p>
                                <p className="text-2xl font-bold text-gray-900">
                                  {showBalances ? account.balance.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 8 }) : '••••'}
                                </p>
                                <p className="text-xs text-gray-400 mt-1">adet/birim</p>
                              </div>
                              {account.investmentType === 'crypto' && account.investmentName && (
                                <div>
                                  <p className="text-xs text-gray-500 mb-1">USD Değeri</p>
                                  <p className="text-2xl font-bold text-green-600">
                                    {showBalances ? formatUSD(account.balance * getCryptoPrice(account.investmentName)) : '••••'}
                                  </p>
                                  <div className="flex items-center space-x-1 mt-1">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                    <p className="text-xs text-gray-400">Canlı</p>
                                  </div>
                                </div>
                              )}
                            </div>
                          ) : (
                            // Regular account layout
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Bakiye</p>
                              <p className="text-2xl font-bold text-gray-900">
                                {formatCurrency(account.balance, account.currency)}
                              </p>
                            </div>
                          )}

                          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                            <p className="text-xs text-gray-400">Güncelleme: {account.lastUpdate}</p>
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => handleEditAccount(account._id)}
                                className="p-3 hover:bg-gray-100 rounded-lg transition group/edit"
                                title="Düzenle"
                              >
                                <Edit2 className="w-4 h-4 text-gray-500 group-hover/edit:text-gray-700" />
                              </button>
                              <button
                                onClick={() => handleDeleteAccount(account._id)}
                                className="p-3 hover:bg-red-50 rounded-lg transition group/delete"
                                title="Sil"
                              >
                                <Trash2 className="w-4 h-4 text-red-400 group-hover/delete:text-red-600" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-2 bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center">
                      <p className="text-gray-500 text-sm">Bu kategoride henüz hesap yok</p>
                      <button
                        onClick={() => setShowAddModal(category.type)}
                        className="mt-3 text-[#FB0000] hover:text-[#d00000] font-medium text-sm"
                      >
                        + Hesap Ekle
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add Account Modal */}
      {showAddModal && <AddAccountModal onClose={() => setShowAddModal(null)} onAccountAdded={handleAccountAdded} type={showAddModal} />}
    </div>
  );
}