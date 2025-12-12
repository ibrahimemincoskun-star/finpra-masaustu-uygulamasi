import { useState, useMemo } from 'react';
import { Search, Filter, Calendar, Download, ArrowUpCircle, ArrowDownCircle, X, ChevronDown, Utensils, ShoppingBag, Home, Car, Briefcase, Heart, CreditCard, Wallet, TrendingUp, Edit2, Trash2, Eye, ChevronRight } from 'lucide-react';
import type { Transaction } from '../App';

type BudgetProps = {
  transactions?: Transaction[];
};

export default function Budget({ transactions = [] }: BudgetProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'income' | 'expense'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  // Get all unique categories
  const allCategories = useMemo(() => {
    const categories = new Set<string>();
    transactions.forEach(t => categories.add(t.category));
    return Array.from(categories).sort();
  }, [transactions]);

  // Filter transactions
  const filteredTransactions = useMemo(() => {
    let filtered = [...transactions];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(t => 
        t.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Type filter
    if (selectedType !== 'all') {
      filtered = filtered.filter(t => t.type === selectedType);
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(t => t.category === selectedCategory);
    }

    // Date range filter
    if (startDate) {
      filtered = filtered.filter(t => new Date(t.date) >= new Date(startDate));
    }
    if (endDate) {
      filtered = filtered.filter(t => new Date(t.date) <= new Date(endDate));
    }

    // Amount range filter
    if (minAmount) {
      filtered = filtered.filter(t => t.amount >= parseFloat(minAmount));
    }
    if (maxAmount) {
      filtered = filtered.filter(t => t.amount <= parseFloat(maxAmount));
    }

    // Sort by date (newest first)
    filtered.sort((a, b) => {
      const dateComparison = new Date(b.date).getTime() - new Date(a.date).getTime();
      if (dateComparison !== 0) return dateComparison;
      return b._id.localeCompare(a._id);
    });

    return filtered;
  }, [transactions, searchQuery, selectedType, selectedCategory, startDate, endDate, minAmount, maxAmount]);

  // Calculate stats
  const stats = useMemo(() => {
    const totalIncome = filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpense = filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const avgTransaction = filteredTransactions.length > 0
      ? (totalIncome + totalExpense) / filteredTransactions.length
      : 0;

    return {
      count: filteredTransactions.length,
      totalIncome,
      totalExpense,
      net: totalIncome - totalExpense,
      avgTransaction,
    };
  }, [filteredTransactions]);

  const formatCurrency = (number: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(number);
  };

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

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedType('all');
    setSelectedCategory('all');
    setStartDate('');
    setEndDate('');
    setMinAmount('');
    setMaxAmount('');
  };

  const hasActiveFilters = searchQuery || selectedType !== 'all' || selectedCategory !== 'all' || 
    startDate || endDate || minAmount || maxAmount;

  const exportToCSV = () => {
    const headers = ['Tarih', 'Tür', 'Kategori', 'Açıklama', 'Tutar'];
    const rows = filteredTransactions.map(t => [
      new Date(t.date).toLocaleDateString('tr-TR'),
      t.type === 'income' ? 'Gelir' : 'Gider',
      t.category,
      t.description || '',
      t.amount.toString()
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `finpra_islemler_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <section>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">İşlemler</h1>
        <p className="text-gray-500">Tüm gelir ve giderlerinizi görüntüleyin ve filtreleyin</p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="İşlem ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
          </div>

          {/* Filter Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl border-2 transition ${
              showFilters || hasActiveFilters
                ? 'bg-black text-white border-black'
                : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
            }`}
          >
            <Filter className="w-5 h-5" />
            <span>Filtrele</span>
            {hasActiveFilters && (
              <span className="bg-[#9bff23] text-black text-xs px-2 py-0.5 rounded-full font-semibold">
                Aktif
              </span>
            )}
          </button>

          {/* Export Button */}
          <button
            onClick={exportToCSV}
            className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300 transition"
          >
            <Download className="w-5 h-5" />
            <span>Dışa Aktar</span>
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="mt-6 pt-6 border-t border-gray-200 grid lg:grid-cols-3 gap-4 animate-in slide-in-from-top-2 duration-200">
            {/* Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">İşlem Türü</label>
              <div className="flex space-x-2">
                <button
                  onClick={() => setSelectedType('all')}
                  className={`flex-1 py-2 px-4 rounded-lg border transition ${
                    selectedType === 'all'
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  Tümü
                </button>
                <button
                  onClick={() => setSelectedType('income')}
                  className={`flex-1 py-2 px-4 rounded-lg border transition ${
                    selectedType === 'income'
                      ? 'bg-[#9bff23] text-black border-[#9bff23]'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  Gelir
                </button>
                <button
                  onClick={() => setSelectedType('expense')}
                  className={`flex-1 py-2 px-4 rounded-lg border transition ${
                    selectedType === 'expense'
                      ? 'bg-[#FB0000] text-white border-[#FB0000]'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  Gider
                </button>
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent appearance-none"
                >
                  <option value="all">Tüm Kategoriler</option>
                  {allCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
              </div>
            </div>

            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tarih Aralığı</label>
              <div className="flex space-x-2">
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
            </div>

            {/* Amount Range */}
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Tutar Aralığı (₺)</label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={minAmount}
                  onChange={(e) => setMinAmount(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={maxAmount}
                  onChange={(e) => setMaxAmount(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <div className="flex items-end">
                <button
                  onClick={clearFilters}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
                >
                  <X className="w-4 h-4" />
                  <span>Filtreleri Temizle</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-gray-600" />
            </div>
            <p className="text-sm text-gray-500">Toplam İşlem</p>
          </div>
          <p className="text-2xl font-bold text-gray-900">{stats.count}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
              <ArrowUpCircle className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-sm text-gray-500">Toplam Gelir</p>
          </div>
          <p className="text-2xl font-bold text-[#9bff23]">{formatCurrency(stats.totalIncome)}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
              <ArrowDownCircle className="w-5 h-5 text-red-600" />
            </div>
            <p className="text-sm text-gray-500">Toplam Gider</p>
          </div>
          <p className="text-2xl font-bold text-[#FB0000]">{formatCurrency(stats.totalExpense)}</p>
        </div>

        <div className="bg-gradient-to-br from-black to-gray-800 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-[#9bff23]" />
            </div>
            <p className="text-sm text-gray-300">Net Değişim</p>
          </div>
          <p className={`text-2xl font-bold ${stats.net >= 0 ? 'text-[#9bff23]' : 'text-red-400'}`}>
            {formatCurrency(stats.net)}
          </p>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-gray-900">
            {hasActiveFilters ? 'Filtrelenmiş İşlemler' : 'Tüm İşlemler'}
          </h3>
          <p className="text-sm text-gray-500">{stats.count} işlem</p>
        </div>

        {filteredTransactions.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500 mb-2">İşlem bulunamadı</p>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-black hover:underline font-medium"
              >
                Filtreleri temizle
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            {filteredTransactions.map((transaction) => {
              const IconComponent = getCategoryIcon(transaction.category);
              const transactionDate = new Date(transaction.date);
              transactionDate.setHours(0, 0, 0, 0);
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              const isFuture = transactionDate > today;

              return (
                <div
                  key={transaction._id}
                  className="group flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition cursor-pointer"
                  onClick={() => setSelectedTransaction(transaction)}
                >
                  <div className="flex items-center space-x-4 flex-1 min-w-0">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <p className="font-medium text-gray-900">{transaction.category}</p>
                        {isFuture && (
                          <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">
                            İleri Tarihli
                          </span>
                        )}
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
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
                            <span className="truncate">{transaction.description}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <span
                      className={`text-xl font-bold ${
                        transaction.type === 'income' ? 'text-[#9bff23]' : 'text-[#FB0000]'
                      }`}
                    >
                      {transaction.type === 'income' ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </span>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedTransaction(transaction);
                      }}
                      className="opacity-0 group-hover:opacity-100 transition p-2 hover:bg-gray-100 rounded-lg"
                    >
                      <Eye className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Transaction Detail Modal */}
      {selectedTransaction && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedTransaction(null)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">İşlem Detayı</h3>
              <button
                onClick={() => setSelectedTransaction(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            {/* Transaction Info */}
            <div className="space-y-6">
              {/* Icon & Type */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center">
                    {(() => {
                      const IconComponent = getCategoryIcon(selectedTransaction.category);
                      return <IconComponent className="w-8 h-8 text-white" />;
                    })()}
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Kategori</p>
                    <p className="text-xl font-bold text-gray-900">{selectedTransaction.category}</p>
                  </div>
                </div>
                <div className={`px-4 py-2 rounded-xl font-semibold ${
                  selectedTransaction.type === 'income'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  {selectedTransaction.type === 'income' ? 'Gelir' : 'Gider'}
                </div>
              </div>

              {/* Amount */}
              <div className={`p-6 rounded-2xl ${
                selectedTransaction.type === 'income'
                  ? 'bg-gradient-to-r from-green-50 to-green-100'
                  : 'bg-gradient-to-r from-red-50 to-red-100'
              }`}>
                <p className="text-sm text-gray-600 mb-2">Tutar</p>
                <p className={`text-4xl font-bold ${
                  selectedTransaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {selectedTransaction.type === 'income' ? '+' : '-'}
                  {formatCurrency(selectedTransaction.amount)}
                </p>
              </div>

              {/* Date */}
              <div>
                <p className="text-sm text-gray-500 mb-2">Tarih</p>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <p className="font-medium text-gray-900">
                    {new Date(selectedTransaction.date).toLocaleDateString('tr-TR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>

              {/* Description */}
              {selectedTransaction.description && (
                <div>
                  <p className="text-sm text-gray-500 mb-2">Açıklama</p>
                  <p className="font-medium text-gray-900 bg-gray-50 p-4 rounded-xl">
                    {selectedTransaction.description}
                  </p>
                </div>
              )}

              {/* ID */}
              <div>
                <p className="text-sm text-gray-500 mb-2">İşlem ID</p>
                <p className="text-xs font-mono text-gray-600 bg-gray-50 p-3 rounded-lg">
                  {selectedTransaction._id}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center space-x-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition">
                <Edit2 className="w-5 h-5" />
                <span>Düzenle</span>
              </button>
              <button className="flex items-center justify-center space-x-2 px-4 py-3 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition">
                <Trash2 className="w-5 h-5" />
                <span>Sil</span>
              </button>
            </div>
          </div>
        </div>
      )}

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