import { useState, useEffect, useMemo } from 'react';
import { 
  BarChart3, TrendingUp, TrendingDown, Calendar, Download, 
  DollarSign, PieChart, Filter, ArrowUpCircle, ArrowDownCircle,
  Repeat, Tag, Trash2, Edit2, FileText, Target, Wallet,
  Percent, TrendingDown as TrendingDownIcon, CircleDollarSign,
  Activity, Zap, Award, Clock, ChevronRight
} from 'lucide-react';
import { BarChart, Bar, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend, AreaChart, Area } from 'recharts';
import ManualTransactionModal from './ManualTransactionModal';
import { ENV } from '../config/env';

type Transaction = {
  _id: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  currency: string;
  description?: string;
  date: string;
  isRecurring?: boolean;
  frequency?: string;
};

type DateRange = 'thisMonth' | 'lastMonth' | 'last3Months' | 'last6Months' | 'thisYear' | 'lastYear' | 'custom';

export default function Reports() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [dateRange, setDateRange] = useState<DateRange>('thisMonth');
  const [activeTab, setActiveTab] = useState<'overview' | 'categories' | 'trends' | 'income' | 'spending' | 'comparison'>('overview');
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const token = localStorage.getItem('authToken');
      
      // Demo mode - load from localStorage
      if (!token || token.startsWith('demo-token')) {
        const demoTransactions = JSON.parse(localStorage.getItem('demoTransactions') || '[]');
        setTransactions(demoTransactions);
        return;
      }

      // Real API call
      const response = await fetch(`${ENV.API_URL}/api/transactions`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setTransactions(data);
      }
    } catch (error) {
      console.error('Error fetching transactions:', error);
      const demoTransactions = JSON.parse(localStorage.getItem('demoTransactions') || '[]');
      setTransactions(demoTransactions);
    }
  };

  const getDateRangeFilter = () => {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    switch (dateRange) {
      case 'thisMonth':
        return {
          start: new Date(now.getFullYear(), now.getMonth(), 1),
          end: new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59)
        };
      case 'lastMonth':
        return {
          start: new Date(now.getFullYear(), now.getMonth() - 1, 1),
          end: new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59)
        };
      case 'last3Months':
        return {
          start: new Date(now.getFullYear(), now.getMonth() - 3, 1),
          end: new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59)
        };
      case 'last6Months':
        return {
          start: new Date(now.getFullYear(), now.getMonth() - 6, 1),
          end: new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59)
        };
      case 'thisYear':
        return {
          start: new Date(now.getFullYear(), 0, 1),
          end: new Date(now.getFullYear(), 11, 31, 23, 59, 59)
        };
      case 'lastYear':
        return {
          start: new Date(now.getFullYear() - 1, 0, 1),
          end: new Date(now.getFullYear() - 1, 11, 31, 23, 59, 59)
        };
      default:
        return {
          start: new Date(now.getFullYear(), now.getMonth(), 1),
          end: new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59)
        };
    }
  };

  const filteredTransactions = useMemo(() => {
    const { start, end } = getDateRangeFilter();
    return transactions.filter(t => {
      const tDate = new Date(t.date);
      return tDate >= start && tDate <= end;
    });
  }, [transactions, dateRange]);

  const recurringTransactions = useMemo(() => {
    return transactions.filter(t => t.isRecurring);
  }, [transactions]);

  const calculateSummary = () => {
    let totalIncome = 0;
    let totalExpense = 0;
    const categoryExpenses: Record<string, number> = {};
    const categoryIncomes: Record<string, number> = {};

    filteredTransactions.forEach(t => {
      if (t.type === 'income') {
        totalIncome += t.amount;
        categoryIncomes[t.category] = (categoryIncomes[t.category] || 0) + t.amount;
      } else {
        totalExpense += t.amount;
        categoryExpenses[t.category] = (categoryExpenses[t.category] || 0) + t.amount;
      }
    });

    const netBalance = totalIncome - totalExpense;
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

    return {
      totalIncome,
      totalExpense,
      netBalance,
      savingsRate,
      categoryExpenses,
      categoryIncomes,
      transactionCount: filteredTransactions.length
    };
  };

  const summary = calculateSummary();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getCategoryChartData = () => {
    const data = Object.entries(summary.categoryExpenses)
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 6);
    
    return data;
  };

  const getMonthlyTrendData = () => {
    const monthlyData: Record<string, { income: number; expense: number; month: string }> = {};
    
    filteredTransactions.forEach(t => {
      const date = new Date(t.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthLabel = date.toLocaleDateString('tr-TR', { month: 'short', year: 'numeric' });
      
      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { income: 0, expense: 0, month: monthLabel };
      }
      
      if (t.type === 'income') {
        monthlyData[monthKey].income += t.amount;
      } else {
        monthlyData[monthKey].expense += t.amount;
      }
    });

    return Object.values(monthlyData).sort((a, b) => a.month.localeCompare(b.month));
  };

  const COLORS = ['#9bff23', '#000000', '#4b5563', '#6b7280', '#9ca3af', '#d1d5db'];

  const handleExport = () => {
    const csvContent = [
      ['Tarih', 'Tür', 'Kategori', 'Tutar', 'Açıklama'],
      ...filteredTransactions.map(t => [
        new Date(t.date).toLocaleDateString('tr-TR'),
        t.type === 'income' ? 'Gelir' : 'Gider',
        t.category,
        t.amount.toString(),
        t.description || ''
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `finpra-rapor-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const deleteRecurringTransaction = async (id: string) => {
    if (!confirm('Bu tekrarlanan işlemi silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      const token = localStorage.getItem('authToken');
      
      // Demo mode
      if (!token || token.startsWith('demo-token')) {
        const demoTransactions = JSON.parse(localStorage.getItem('demoTransactions') || '[]');
        const updated = demoTransactions.filter((t: Transaction) => t._id !== id);
        localStorage.setItem('demoTransactions', JSON.stringify(updated));
        setTransactions(updated);
        return;
      }

      // Real API call
      const response = await fetch(`${ENV.API_URL}/api/transactions/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setTransactions(transactions.filter(t => t._id !== id));
      }
    } catch (error) {
      console.error('Error deleting transaction:', error);
    }
  };

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setShowEditModal(true);
  };

  const handleEditSuccess = () => {
    fetchTransactions();
    setShowEditModal(false);
    setEditingTransaction(null);
  };

  const groupRecurringByFrequency = () => {
    const groups: Record<string, Transaction[]> = {
      daily: [],
      weekly: [],
      monthly: [],
      yearly: [],
    };

    recurringTransactions.forEach(transaction => {
      const freq = transaction.frequency || 'monthly';
      if (groups[freq]) {
        groups[freq].push(transaction);
      }
    });

    return groups;
  };

  const getRecurringDateText = (transaction: Transaction) => {
    const date = new Date(transaction.date);
    const frequency = transaction.frequency || 'monthly';

    switch (frequency) {
      case 'daily':
        return 'Her gün';
      case 'weekly': {
        const days = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
        const dayName = days[date.getDay()];
        return `Her ${dayName}`;
      }
      case 'monthly': {
        const dayOfMonth = date.getDate();
        return `Her ayın ${dayOfMonth}'si`;
      }
      case 'yearly': {
        const dayOfMonth = date.getDate();
        const months = [
          'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
          'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
        ];
        const monthName = months[date.getMonth()];
        return `Her yıl ${dayOfMonth} ${monthName}`;
      }
      default:
        return new Date(transaction.date).toLocaleDateString('tr-TR');
    }
  };

  const getCurrencySymbol = (currency: string) => {
    const symbols: Record<string, string> = {
      TRY: '₺',
      USD: '$',
      EUR: '',
      GBP: '£',
    };
    return symbols[currency] || currency;
  };

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Income Card */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
              <ArrowUpCircle className="w-6 h-6 text-white" />
            </div>
            <div className="text-xs font-semibold text-green-700 bg-green-100 px-3 py-1 rounded-full">
              Gelir
            </div>
          </div>
          <p className="text-3xl font-bold text-green-700 mb-1">
            {formatCurrency(summary.totalIncome)}
          </p>
          <p className="text-sm text-green-600">
            {filteredTransactions.filter(t => t.type === 'income').length} işlem
          </p>
        </div>

        {/* Expense Card */}
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border-2 border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gray-700 rounded-xl flex items-center justify-center">
              <ArrowDownCircle className="w-6 h-6 text-white" />
            </div>
            <div className="text-xs font-semibold text-gray-300 bg-gray-800 px-3 py-1 rounded-full">
              Gider
            </div>
          </div>
          <p className="text-3xl font-bold text-white mb-1">
            {formatCurrency(summary.totalExpense)}
          </p>
          <p className="text-sm text-gray-400">
            {filteredTransactions.filter(t => t.type === 'expense').length} işlem
          </p>
        </div>

        {/* Net Balance Card */}
        <div className={`rounded-2xl p-6 border-2 ${
          summary.netBalance >= 0 
            ? 'bg-gradient-to-br from-[#9bff23]/20 to-green-50 border-[#9bff23]' 
            : 'bg-gradient-to-br from-gray-100 to-gray-50 border-gray-300'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              summary.netBalance >= 0 ? 'bg-[#9bff23]' : 'bg-gray-400'
            }`}>
              <Wallet className="w-6 h-6 text-black" />
            </div>
            <div className={`text-xs font-semibold px-3 py-1 rounded-full ${
              summary.netBalance >= 0 
                ? 'text-black bg-[#9bff23]/30' 
                : 'text-gray-700 bg-gray-200'
            }`}>
              Net Bakiye
            </div>
          </div>
          <p className={`text-3xl font-bold mb-1 ${
            summary.netBalance >= 0 ? 'text-black' : 'text-gray-900'
          }`}>
            {formatCurrency(summary.netBalance)}
          </p>
          <p className={`text-sm ${
            summary.netBalance >= 0 ? 'text-green-700' : 'text-gray-600'
          }`}>
            Tasarruf Oranı: %{summary.savingsRate.toFixed(1)}
          </p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" style={{ minWidth: 0 }}>
        {/* Monthly Trend */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200" style={{ minWidth: 0, overflow: 'hidden' }}>
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-[#9bff23]" />
            Aylık Trend
          </h3>
          <div className="w-full" style={{ height: '300px', minWidth: 0, minHeight: 0 }}>
            <ResponsiveContainer width="100%" height="100%" minWidth={400} minHeight={400}>
              <LineChart data={getMonthlyTrendData()}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} tickFormatter={(value) => `₺${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Legend />
                <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2} name="Gelir" />
                <Line type="monotone" dataKey="expense" stroke="#000000" strokeWidth={2} name="Gider" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Categories */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200" style={{ minWidth: 0, overflow: 'hidden' }}>
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-[#9bff23]" />
            En Çok Harcama Yapılan Kategoriler
          </h3>
          <div className="w-full" style={{ height: '300px', minWidth: 0, minHeight: 0 }}>
            <ResponsiveContainer width="100%" height="100%" minWidth={300} minHeight={300}>
              <BarChart data={getCategoryChartData()}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="category" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} tickFormatter={(value) => `₺${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Bar dataKey="amount" fill="#9bff23" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCategoriesTab = () => {
    const categoryData = getCategoryChartData();
    const total = categoryData.reduce((sum, item) => sum + item.amount, 0);

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" style={{ minWidth: 0 }}>
          {/* Pie Chart */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200" style={{ minWidth: 0, overflow: 'hidden' }}>
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <PieChart className="w-5 h-5 mr-2 text-[#9bff23]" />
              Kategori Dağılımı
            </h3>
            <div className="w-full" style={{ height: '300px', minWidth: 0, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <RePieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="amount"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => formatCurrency(value)} />
                </RePieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category List */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Kategori Detayları</h3>
            <div className="space-y-3">
              {categoryData.map((item, index) => {
                const percentage = (item.amount / total) * 100;
                return (
                  <div key={item.category} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-4 h-4 rounded-full" 
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span className="font-medium text-gray-900">{item.category}</span>
                      </div>
                      <span className="font-semibold text-gray-900">{formatCurrency(item.amount)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="h-2 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${percentage}%`,
                          backgroundColor: COLORS[index % COLORS.length]
                        }}
                      />
                    </div>
                    <p className="text-xs text-gray-500">%{percentage.toFixed(1)} toplam harcama</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderTrendsTab = () => {
    const monthlyData = getMonthlyTrendData();
    
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-6 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-[#9bff23]" />
            Gelir & Gider Trendi
          </h3>
          <div className="w-full" style={{ height: '400px', minWidth: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} tickFormatter={(value) => `₺${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="income" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  name="Gelir"
                  dot={{ fill: '#10b981', r: 5 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="expense" 
                  stroke="#000000" 
                  strokeWidth={3}
                  name="Gider"
                  dot={{ fill: '#000000', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-[#9bff23]/10 to-green-50 rounded-2xl p-6 border-2 border-[#9bff23]">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-[#9bff23] rounded-xl flex items-center justify-center">
                <Target className="w-5 h-5 text-black" />
              </div>
              <h4 className="font-semibold text-gray-900">Analiz</h4>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Ortalama Aylık Gelir:</span> {formatCurrency(monthlyData.reduce((sum, m) => sum + m.income, 0) / (monthlyData.length || 1))}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Ortalama Aylık Gider:</span> {formatCurrency(monthlyData.reduce((sum, m) => sum + m.expense, 0) / (monthlyData.length || 1))}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Toplam İşlem:</span> {filteredTransactions.length}
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border-2 border-gray-700">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gray-700 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h4 className="font-semibold text-white">Öneriler</h4>
            </div>
            <div className="space-y-2">
              {summary.savingsRate < 20 && (
                <p className="text-sm text-gray-300">
                  💡 Tasarruf oranınız düşük. Harcamalarınızı gözden geçirin.
                </p>
              )}
              {summary.savingsRate >= 20 && (
                <p className="text-sm text-gray-300">
                  ✅ Harika! Tasarruf oranınız sağlıklı seviyede.
                </p>
              )}
              {Object.keys(summary.categoryExpenses).length > 0 && (
                <p className="text-sm text-gray-300">
                  📊 En çok {Object.entries(summary.categoryExpenses).sort((a, b) => b[1] - a[1])[0][0]} kategorisinde harcama yapıyorsunuz.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderIncomeTab = () => {
    const incomeData = Object.entries(summary.categoryIncomes)
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount);
    
    const incomeTransactions = filteredTransactions.filter(t => t.type === 'income');
    const topIncomes = [...incomeTransactions].sort((a, b) => b.amount - a.amount).slice(0, 5);
    
    return (
      <div className="space-y-6">
        {/* Income Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <CircleDollarSign className="w-5 h-5 text-gray-700" />
              </div>
              <p className="text-sm font-medium text-gray-600">Toplam Gelir</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(summary.totalIncome)}</p>
            <p className="text-xs text-gray-500 mt-1">{incomeTransactions.length} işlem</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-gray-700" />
              </div>
              <p className="text-sm font-medium text-gray-600">Ort. İşlem</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {formatCurrency(incomeTransactions.length > 0 ? summary.totalIncome / incomeTransactions.length : 0)}
            </p>
            <p className="text-xs text-gray-500 mt-1">İşlem başına</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Award className="w-5 h-5 text-gray-700" />
              </div>
              <p className="text-sm font-medium text-gray-600">En Yüksek</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {formatCurrency(topIncomes.length > 0 ? topIncomes[0].amount : 0)}
            </p>
            <p className="text-xs text-gray-500 mt-1 truncate">{topIncomes.length > 0 ? topIncomes[0].category : '-'}</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Tag className="w-5 h-5 text-gray-700" />
              </div>
              <p className="text-sm font-medium text-gray-600">Kategori</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">{incomeData.length}</p>
            <p className="text-xs text-gray-500 mt-1">Farklı kaynak</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Income by Category */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <PieChart className="w-5 h-5 mr-2 text-[#9bff23]" />
              Kategoriye Göre Gelir Dağılımı
            </h3>
            <div className="space-y-3">
              {incomeData.slice(0, 6).map((item, index) => {
                const percentage = (item.amount / summary.totalIncome) * 100;
                return (
                  <div key={item.category} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                          <span className="text-xs font-bold text-gray-700">#{index + 1}</span>
                        </div>
                        <span className="font-medium text-gray-900">{item.category}</span>
                      </div>
                      <span className="font-semibold text-gray-900">{formatCurrency(item.amount)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="h-2 rounded-full bg-green-500 transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500">%{percentage.toFixed(1)} toplam gelir</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top 5 Income Transactions */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Award className="w-5 h-5 mr-2 text-[#9bff23]" />
              En Yüksek 5 Gelir İşlemi
            </h3>
            <div className="space-y-3">
              {topIncomes.map((transaction, index) => (
                <div key={transaction._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                      <span className="text-sm font-bold text-white">#{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{transaction.category}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(transaction.date).toLocaleDateString('tr-TR')}
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-green-700">{formatCurrency(transaction.amount)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderSpendingTab = () => {
    const expenseTransactions = filteredTransactions.filter(t => t.type === 'expense');
    const topExpenses = [...expenseTransactions].sort((a, b) => b.amount - a.amount).slice(0, 5);
    const dailyAvg = summary.totalExpense / 30;
    
    return (
      <div className="space-y-6">
        {/* Spending Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-5 text-white">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gray-700 rounded-xl flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm font-medium text-gray-300">Toplam Harcama</p>
            </div>
            <p className="text-2xl font-bold">{formatCurrency(summary.totalExpense)}</p>
            <p className="text-xs text-gray-400 mt-1">{expenseTransactions.length} işlem</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-gray-700" />
              </div>
              <p className="text-sm font-medium text-gray-600">Günlük Ort.</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(dailyAvg)}</p>
            <p className="text-xs text-gray-500 mt-1">Son 30 gün</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <TrendingDownIcon className="w-5 h-5 text-gray-700" />
              </div>
              <p className="text-sm font-medium text-gray-600">Ort. İşlem</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {formatCurrency(expenseTransactions.length > 0 ? summary.totalExpense / expenseTransactions.length : 0)}
            </p>
            <p className="text-xs text-gray-500 mt-1">İşlem başına</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-gray-700" />
              </div>
              <p className="text-sm font-medium text-gray-600">En Büyük</p>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {formatCurrency(topExpenses.length > 0 ? topExpenses[0].amount : 0)}
            </p>
            <p className="text-xs text-gray-500 mt-1 truncate">{topExpenses.length > 0 ? topExpenses[0].category : '-'}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" style={{ minWidth: 0 }}>
          {/* Spending Breakdown */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200" style={{ minWidth: 0, overflow: 'hidden' }}>
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-[#9bff23]" />
              Kategori Bazlı Harcama
            </h3>
            <div className="w-full" style={{ height: '350px', minWidth: 0, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%" minWidth={350} minHeight={350}>
                <BarChart data={getCategoryChartData()} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis type="number" stroke="#6b7280" fontSize={12} tickFormatter={(value) => `₺${value}`} />
                  <YAxis type="category" dataKey="category" stroke="#6b7280" fontSize={12} width={100} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                    formatter={(value: number) => formatCurrency(value)}
                  />
                  <Bar dataKey="amount" fill="#000000" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top 5 Expenses */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Zap className="w-5 h-5 mr-2 text-[#9bff23]" />
              En Büyük 5 Harcama
            </h3>
            <div className="space-y-3">
              {topExpenses.length > 0 ? (
                topExpenses.map((transaction, index) => (
                  <div key={transaction._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                        <span className="text-sm font-bold text-white">#{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{transaction.category}</p>
                        <p className="text-xs text-gray-500">
                          {new Date(transaction.date).toLocaleDateString('tr-TR')}
                        </p>
                      </div>
                    </div>
                    <p className="font-bold text-gray-900">{formatCurrency(transaction.amount)}</p>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 text-sm">Henüz harcama işlemi yok</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderComparisonTab = () => {
    const monthlyData = getMonthlyTrendData();
    const hasData = monthlyData.length >= 2;
    
    let trend = 'stable';
    let trendPercentage = 0;
    
    if (hasData) {
      const latest = monthlyData[monthlyData.length - 1];
      const previous = monthlyData[monthlyData.length - 2];
      const change = ((latest.expense - previous.expense) / previous.expense) * 100;
      trendPercentage = Math.abs(change);
      trend = change > 5 ? 'up' : change < -5 ? 'down' : 'stable';
    }
    
    return (
      <div className="space-y-6">
        {/* Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-900">Harcama Trendi</h4>
              {trend === 'up' && <TrendingUp className="w-5 h-5 text-red-500" />}
              {trend === 'down' && <TrendingDown className="w-5 h-5 text-green-500" />}
              {trend === 'stable' && <Activity className="w-5 h-5 text-gray-500" />}
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-2">
              {trend === 'up' && '+'}%{trendPercentage.toFixed(1)}
            </p>
            <p className="text-sm text-gray-600">
              {trend === 'up' && 'Geçen aya göre artış'}
              {trend === 'down' && 'Geçen aya göre azalış'}
              {trend === 'stable' && 'Stabil seyir'}
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#9bff23]/10 to-green-50 border-2 border-[#9bff23] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-900">Tasarruf Oranı</h4>
              <Percent className="w-5 h-5 text-black" />
            </div>
            <p className="text-3xl font-bold text-black mb-2">
              %{summary.savingsRate.toFixed(1)}
            </p>
            <p className="text-sm text-gray-700">
              {summary.savingsRate >= 20 ? 'Mükemmel seviye!' : 'Artırılabilir'}
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold">Net Durum</h4>
              <Wallet className="w-5 h-5" />
            </div>
            <p className="text-3xl font-bold mb-2">
              {formatCurrency(summary.netBalance)}
            </p>
            <p className="text-sm text-gray-400">
              {summary.netBalance >= 0 ? 'Pozitif bakiye' : 'Negatif bakiye'}
            </p>
          </div>
        </div>

        {/* Detailed Comparison Chart */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-6 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-[#9bff23]" />
            Aylık Karşılaştırmalı Analiz
          </h3>
          <div className="w-full" style={{ height: '400px', minWidth: 0 }}>
            <ResponsiveContainer width="100%" height="100%" minWidth={400} minHeight={400}>
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#000000" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#000000" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} tickFormatter={(value) => `₺${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="income" 
                  stroke="#10b981" 
                  fillOpacity={1}
                  fill="url(#colorIncome)"
                  name="Gelir"
                />
                <Area 
                  type="monotone" 
                  dataKey="expense" 
                  stroke="#000000" 
                  fillOpacity={1}
                  fill="url(#colorExpense)"
                  name="Gider"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Breakdown Table */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4">Aylık Detaylı Karşılaştırma</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Dönem</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-900">Gelir</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-900">Gider</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-900">Net</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-900">Tasarruf %</th>
                </tr>
              </thead>
              <tbody>
                {monthlyData.map((month, index) => {
                  const net = month.income - month.expense;
                  const savings = month.income > 0 ? ((net / month.income) * 100) : 0;
                  return (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition">
                      <td className="py-3 px-4 font-medium text-gray-900">{month.month}</td>
                      <td className="py-3 px-4 text-right text-green-700 font-semibold">{formatCurrency(month.income)}</td>
                      <td className="py-3 px-4 text-right text-gray-900 font-semibold">{formatCurrency(month.expense)}</td>
                      <td className={`py-3 px-4 text-right font-semibold ${net >= 0 ? 'text-green-700' : 'text-red-600'}`}>
                        {formatCurrency(net)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          savings >= 20 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                        }`}>
                          %{savings.toFixed(1)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Finansal Raporlar</h2>
            <p className="text-gray-600">Gelir, gider ve tasarruflarınızı detaylı analiz edin</p>
          </div>
          <button
            onClick={handleExport}
            className="flex items-center space-x-2 bg-[#9bff23] text-black px-6 py-3 rounded-xl font-semibold hover:bg-[#8ee520] transition-colors"
          >
            <Download className="w-5 h-5" />
            <span>Dışa Aktar</span>
          </button>
        </div>

        {/* Date Range Selector */}
        <div className="flex items-center space-x-3 bg-white rounded-xl p-2 border border-gray-200 inline-flex">
          <Filter className="w-5 h-5 text-gray-400 ml-2" />
          {[
            { value: 'thisMonth', label: 'Bu Ay' },
            { value: 'lastMonth', label: 'Geçen Ay' },
            { value: 'last3Months', label: 'Son 3 Ay' },
            { value: 'last6Months', label: 'Son 6 Ay' },
            { value: 'thisYear', label: 'Bu Yıl' },
            { value: 'lastYear', label: 'Geçen Yıl' },
          ].map(range => (
            <button
              key={range.value}
              onClick={() => setDateRange(range.value as DateRange)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                dateRange === range.value
                  ? 'bg-[#9bff23] text-black'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {[
            { value: 'overview', label: 'Genel Bakış', icon: BarChart3 },
            { value: 'categories', label: 'Kategoriler', icon: PieChart },
            { value: 'trends', label: 'Trendler', icon: TrendingUp },
            { value: 'income', label: 'Gelir Analizi', icon: CircleDollarSign },
            { value: 'spending', label: 'Harcama Analizi', icon: Activity },
            { value: 'comparison', label: 'Karşılaştırma', icon: Percent },
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value as any)}
                className={`flex flex-col items-center justify-center p-4 rounded-xl font-medium transition-all ${
                  activeTab === tab.value
                    ? 'bg-black text-white shadow-lg scale-105'
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <Icon className="w-6 h-6 mb-2" />
                <span className="text-xs text-center">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div key={activeTab}>
        {activeTab === 'overview' && renderOverviewTab()}
        {activeTab === 'categories' && renderCategoriesTab()}
        {activeTab === 'trends' && renderTrendsTab()}
        {activeTab === 'income' && renderIncomeTab()}
        {activeTab === 'spending' && renderSpendingTab()}
        {activeTab === 'comparison' && renderComparisonTab()}
      </div>

      {/* Edit Modal */}
      {showEditModal && editingTransaction && (
        <ManualTransactionModal
          transaction={editingTransaction}
          onSuccess={handleEditSuccess}
          onClose={() => setShowEditModal(false)}
        />
      )}
    </section>
  );
}