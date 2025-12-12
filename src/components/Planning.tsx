import { useState, useEffect } from 'react';
import { TrendingDown, TrendingUp, Target, Plus, Edit2, Trash2, AlertTriangle, CheckCircle, Calendar, DollarSign, PieChart } from 'lucide-react';

type Budget = {
  _id: string;
  category: string;
  limit: number;
  spent: number;
  currency: string;
  period: 'monthly' | 'weekly' | 'yearly';
};

type Transaction = {
  _id: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  currency: string;
  date: string;
};

export default function Planning() {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingBudget, setEditingBudget] = useState<Budget | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<'monthly' | 'weekly' | 'yearly'>('monthly');

  useEffect(() => {
    loadBudgets();
    loadTransactions();
  }, []);

  const loadBudgets = () => {
    const storedBudgets = localStorage.getItem('budgets');
    if (storedBudgets) {
      setBudgets(JSON.parse(storedBudgets));
    } else {
      // Demo data
      const demoBudgets: Budget[] = [
        { _id: '1', category: 'Market', limit: 2000, spent: 1450, currency: 'TRY', period: 'monthly' },
        { _id: '2', category: 'Restoran', limit: 1000, spent: 850, currency: 'TRY', period: 'monthly' },
        { _id: '3', category: 'Ulaşım', limit: 500, spent: 620, currency: 'TRY', period: 'monthly' },
        { _id: '4', category: 'Eğlence', limit: 800, spent: 350, currency: 'TRY', period: 'monthly' },
        { _id: '5', category: 'Alışveriş', limit: 1500, spent: 1200, currency: 'TRY', period: 'monthly' },
      ];
      localStorage.setItem('budgets', JSON.stringify(demoBudgets));
      setBudgets(demoBudgets);
    }
  };

  const loadTransactions = () => {
    const demoTransactions = localStorage.getItem('demoTransactions');
    if (demoTransactions) {
      setTransactions(JSON.parse(demoTransactions));
    }
  };

  const calculateSpent = (budget: Budget) => {
    const now = new Date();
    let startDate = new Date();

    if (budget.period === 'monthly') {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    } else if (budget.period === 'weekly') {
      const day = now.getDay();
      startDate = new Date(now);
      startDate.setDate(now.getDate() - day);
    } else if (budget.period === 'yearly') {
      startDate = new Date(now.getFullYear(), 0, 1);
    }

    const relevantTransactions = transactions.filter(t => 
      t.type === 'expense' &&
      t.category === budget.category &&
      t.currency === budget.currency &&
      new Date(t.date) >= startDate
    );

    return relevantTransactions.reduce((sum, t) => sum + t.amount, 0);
  };

  const deleteBudget = (id: string) => {
    const updatedBudgets = budgets.filter(b => b._id !== id);
    setBudgets(updatedBudgets);
    localStorage.setItem('budgets', JSON.stringify(updatedBudgets));
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 100) return 'bg-[#FB0000]';
    if (percentage >= 80) return 'bg-yellow-500';
    return 'bg-[#9bff23]';
  };

  const getStatusIcon = (percentage: number) => {
    if (percentage >= 100) {
      return <AlertTriangle className="w-5 h-5 text-[#FB0000]" />;
    }
    if (percentage >= 80) {
      return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
    }
    return <CheckCircle className="w-5 h-5 text-[#9bff23]" />;
  };

  const getCurrencySymbol = (currency: string) => {
    const symbols: { [key: string]: string } = {
      TRY: '₺',
      USD: '$',
      EUR: '€',
      GBP: '£',
    };
    return symbols[currency] || currency;
  };

  const getPeriodLabel = (period: string) => {
    const labels: { [key: string]: string } = {
      monthly: 'Aylık',
      weekly: 'Haftalık',
      yearly: 'Yıllık',
    };
    return labels[period] || period;
  };

  const filteredBudgets = budgets.filter(b => b.period === selectedPeriod);

  const totalLimit = filteredBudgets.reduce((sum, b) => {
    if (b.currency === 'TRY') return sum + b.limit;
    return sum;
  }, 0);

  const totalSpent = filteredBudgets.reduce((sum, b) => {
    if (b.currency === 'TRY') {
      const spent = calculateSpent(b);
      return sum + spent;
    }
    return sum;
  }, 0);

  const totalPercentage = totalLimit > 0 ? (totalSpent / totalLimit) * 100 : 0;

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Harcama Planlaması</h2>
          <p className="text-gray-500 mt-1">Bütçe hedeflerinizi belirleyin ve harcamalarınızı takip edin</p>
        </div>
        <button
          onClick={() => {
            setEditingBudget(null);
            setShowAddModal(true);
          }}
          className="flex items-center space-x-2 bg-[#FB0000] hover:bg-[#FB0000]/90 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg"
        >
          <Plus className="w-5 h-5" />
          <span>Yeni Bütçe</span>
        </button>
      </div>

      {/* Period Selector */}
      <div className="flex space-x-3 bg-white p-2 rounded-xl shadow-md">
        <button
          onClick={() => setSelectedPeriod('weekly')}
          className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
            selectedPeriod === 'weekly'
              ? 'bg-black text-white shadow-lg'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>Haftalık</span>
          </div>
        </button>
        <button
          onClick={() => setSelectedPeriod('monthly')}
          className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
            selectedPeriod === 'monthly'
              ? 'bg-black text-white shadow-lg'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>Aylık</span>
          </div>
        </button>
        <button
          onClick={() => setSelectedPeriod('yearly')}
          className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
            selectedPeriod === 'yearly'
              ? 'bg-black text-white shadow-lg'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>Yıllık</span>
          </div>
        </button>
      </div>

      {/* Overall Summary */}
      {filteredBudgets.length > 0 && (
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <PieChart className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white/80">Toplam {getPeriodLabel(selectedPeriod)} Bütçe</h3>
                <p className="text-2xl font-bold">{getCurrencySymbol('TRY')}{totalLimit.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-white/80">Harcanan</p>
              <p className={`text-2xl font-bold ${totalPercentage >= 100 ? 'text-[#FB0000]' : totalPercentage >= 80 ? 'text-yellow-400' : 'text-[#9bff23]'}`}>
                {getCurrencySymbol('TRY')}{totalSpent.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-white/80">İlerleme</span>
              <span className="font-bold">{totalPercentage.toFixed(1)}%</span>
            </div>
            <div className="h-4 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${getProgressColor(totalPercentage)}`}
                style={{ width: `${Math.min(totalPercentage, 100)}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-white/60">
              <span>Kalan: {getCurrencySymbol('TRY')}{(totalLimit - totalSpent).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              <span>{filteredBudgets.length} kategori</span>
            </div>
          </div>
        </div>
      )}

      {/* Budget Cards */}
      {filteredBudgets.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredBudgets.map((budget) => {
            const spent = calculateSpent(budget);
            const percentage = budget.limit > 0 ? (spent / budget.limit) * 100 : 0;
            const remaining = budget.limit - spent;

            return (
              <div
                key={budget._id}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow border-2 border-gray-100"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      {getStatusIcon(percentage)}
                      <h3 className="font-bold text-gray-800">{budget.category}</h3>
                    </div>
                    <p className="text-xs text-gray-500">{getPeriodLabel(budget.period)}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        setEditingBudget(budget);
                        setShowAddModal(true);
                      }}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <Edit2 className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => deleteBudget(budget._id)}
                      className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-[#FB0000]" />
                    </button>
                  </div>
                </div>

                {/* Amount Info */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-500 mb-1">Limit</p>
                    <p className="font-bold text-gray-800">
                      {getCurrencySymbol(budget.currency)}{budget.limit.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div className={`rounded-xl p-3 ${percentage >= 100 ? 'bg-red-50' : percentage >= 80 ? 'bg-yellow-50' : 'bg-green-50'}`}>
                    <p className="text-xs text-gray-500 mb-1">Kalan</p>
                    <p className={`font-bold ${percentage >= 100 ? 'text-[#FB0000]' : percentage >= 80 ? 'text-yellow-600' : 'text-green-600'}`}>
                      {getCurrencySymbol(budget.currency)}{remaining.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Harcanan: {getCurrencySymbol(budget.currency)}{spent.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    <span className={`font-bold ${percentage >= 100 ? 'text-[#FB0000]' : percentage >= 80 ? 'text-yellow-600' : 'text-gray-700'}`}>
                      {percentage.toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${getProgressColor(percentage)}`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Warning Messages */}
                {percentage >= 100 && (
                  <div className="mt-4 flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-xl">
                    <AlertTriangle className="w-5 h-5 text-[#FB0000] flex-shrink-0" />
                    <p className="text-sm font-semibold text-[#FB0000]">
                      Bütçe limiti aşıldı!
                    </p>
                  </div>
                )}
                {percentage >= 80 && percentage < 100 && (
                  <div className="mt-4 flex items-center space-x-2 p-3 bg-yellow-50 border border-yellow-200 rounded-xl">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                    <p className="text-sm font-semibold text-yellow-700">
                      Bütçenin %{percentage.toFixed(0)}&apos;i kullanıldı
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-12 text-center shadow-md">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="font-bold text-gray-800 mb-2">
            Henüz {getPeriodLabel(selectedPeriod).toLowerCase()} bütçe tanımlanmamış
          </h3>
          <p className="text-gray-500 mb-6">
            Harcama hedeflerinizi belirlemek için yeni bir bütçe ekleyin
          </p>
          <button
            onClick={() => {
              setEditingBudget(null);
              setShowAddModal(true);
            }}
            className="bg-[#FB0000] hover:bg-[#FB0000]/90 text-white px-6 py-3 rounded-xl font-semibold transition-all inline-flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>İlk Bütçeni Oluştur</span>
          </button>
        </div>
      )}

      {/* Add/Edit Budget Modal */}
      {showAddModal && (
        <BudgetModal
          budget={editingBudget}
          onClose={() => {
            setShowAddModal(false);
            setEditingBudget(null);
          }}
          onSave={(budget) => {
            if (editingBudget) {
              // Update
              const updatedBudgets = budgets.map(b =>
                b._id === editingBudget._id ? { ...budget, _id: editingBudget._id } : b
              );
              setBudgets(updatedBudgets);
              localStorage.setItem('budgets', JSON.stringify(updatedBudgets));
            } else {
              // Create
              const newBudget = { ...budget, _id: Date.now().toString() };
              const updatedBudgets = [...budgets, newBudget];
              setBudgets(updatedBudgets);
              localStorage.setItem('budgets', JSON.stringify(updatedBudgets));
            }
            setShowAddModal(false);
            setEditingBudget(null);
          }}
        />
      )}
    </section>
  );
}

// Budget Modal Component
function BudgetModal({
  budget,
  onClose,
  onSave,
}: {
  budget: Budget | null;
  onClose: () => void;
  onSave: (budget: Omit<Budget, '_id'>) => void;
}) {
  const [category, setCategory] = useState(budget?.category || '');
  const [limit, setLimit] = useState(budget?.limit.toString() || '');
  const [currency, setCurrency] = useState(budget?.currency || 'TRY');
  const [period, setPeriod] = useState<'monthly' | 'weekly' | 'yearly'>(budget?.period || 'monthly');
  const [customCategory, setCustomCategory] = useState('');

  const expenseCategories = [
    'Market',
    'Restoran',
    'Ulaşım',
    'Kira',
    'Fatura',
    'Abonelik',
    'Eğlence',
    'Sağlık',
    'Alışveriş',
    'Eğitim',
    'Spor',
    'Seyahat',
    'Sigorta',
    'Kredi Kartı Ödemesi',
    'Hediye',
    'Diğer Giderler',
  ];

  const currencies = [
    { code: 'TRY', symbol: '₺', name: 'Türk Lirası' },
    { code: 'USD', symbol: '$', name: 'Dolar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'Sterlin' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalCategory = category === 'custom' ? customCategory : category;
    onSave({
      category: finalCategory,
      limit: parseFloat(limit),
      spent: budget?.spent || 0,
      currency,
      period,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/20">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="relative p-6 bg-black">
          <div className="flex items-center space-x-3 text-white">
            <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Target className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">
                {budget ? 'Bütçeyi Düzenle' : 'Yeni Bütçe Oluştur'}
              </h3>
              <p className="text-white/80 text-sm">
                Kategori bazlı harcama limiti belirleyin
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Period Selection */}
          <div>
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
              <Calendar className="w-4 h-4" />
              <span>Periyot</span>
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setPeriod('weekly')}
                className={`py-3 px-4 rounded-xl font-semibold transition-all border-2 ${
                  period === 'weekly'
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                }`}
              >
                Haftalık
              </button>
              <button
                type="button"
                onClick={() => setPeriod('monthly')}
                className={`py-3 px-4 rounded-xl font-semibold transition-all border-2 ${
                  period === 'monthly'
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                }`}
              >
                Aylık
              </button>
              <button
                type="button"
                onClick={() => setPeriod('yearly')}
                className={`py-3 px-4 rounded-xl font-semibold transition-all border-2 ${
                  period === 'yearly'
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                }`}
              >
                Yıllık
              </button>
            </div>
          </div>

          {/* Category Selection */}
          <div>
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
              <DollarSign className="w-4 h-4" />
              <span>Kategori</span>
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white font-semibold text-gray-700"
            >
              <option value="">Kategori seçin</option>
              {expenseCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
              <option value="custom">Özel Kategori...</option>
            </select>
            {category === 'custom' && (
              <input
                type="text"
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                placeholder="Kategori adını girin"
                required
                className="mt-3 w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
              />
            )}
          </div>

          {/* Budget Limit */}
          <div>
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
              <Target className="w-4 h-4" />
              <span>Bütçe Limiti</span>
            </label>
            <div className="flex items-center space-x-3">
              <input
                type="number"
                value={limit}
                onChange={(e) => setLimit(e.target.value)}
                required
                min="0.01"
                step="0.01"
                placeholder="0.00"
                className="flex-1 text-2xl font-bold px-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
              />
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="px-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white font-semibold text-gray-700"
              >
                {currencies.map((curr) => (
                  <option key={curr.code} value={curr.code}>
                    {curr.symbol} {curr.code}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-6 rounded-xl font-semibold border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all"
            >
              İptal
            </button>
            <button
              type="submit"
              className="flex-1 py-3 px-6 rounded-xl font-semibold bg-[#FB0000] hover:bg-[#FB0000]/90 text-white transition-all shadow-lg"
            >
              {budget ? 'Güncelle' : 'Oluştur'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
