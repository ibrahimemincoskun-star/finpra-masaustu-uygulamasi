import { useState, useEffect } from 'react';
import { Repeat, TrendingUp, TrendingDown, Calendar, Trash2, Edit2, Plus } from 'lucide-react';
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

export default function RecurringTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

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

  const recurringTransactions = transactions.filter(t => t.isRecurring);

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

  const handleAddSuccess = () => {
    fetchTransactions();
    setShowAddModal(false);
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
      EUR: '€',
      GBP: '£',
    };
    return symbols[currency] || currency;
  };

  const groups = groupRecurringByFrequency();
  const frequencies = [
    { key: 'daily', label: 'Günlük', data: groups.daily },
    { key: 'weekly', label: 'Haftalık', data: groups.weekly },
    { key: 'monthly', label: 'Aylık', data: groups.monthly },
    { key: 'yearly', label: 'Yıllık', data: groups.yearly },
  ];

  const totalRecurring = recurringTransactions.length;
  const totalRecurringIncome = recurringTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const totalRecurringExpense = recurringTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <section>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Tekrarlanan İşlemler</h2>
            <p className="text-gray-600">Düzenli gelir ve giderlerinizi yönetin</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center space-x-2 bg-[#9bff23] text-black px-6 py-3 rounded-xl font-semibold hover:bg-[#8ee520] transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Yeni Ekle</span>
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-[#9bff23] rounded-xl flex items-center justify-center">
                <Repeat className="w-6 h-6 text-black" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{totalRecurring}</p>
            <p className="text-sm text-gray-600">Toplam Tekrarlanan İşlem</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold text-green-700 mb-1">
              ₺{totalRecurringIncome.toLocaleString('tr-TR')}
            </p>
            <p className="text-sm text-green-600">Aylık Düzenli Gelir</p>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border-2 border-gray-700">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-gray-700 rounded-xl flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold text-white mb-1">
              ₺{totalRecurringExpense.toLocaleString('tr-TR')}
            </p>
            <p className="text-sm text-gray-400">Aylık Düzenli Gider</p>
          </div>
        </div>
      </div>

      {/* Recurring Transactions List */}
      {recurringTransactions.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
          <Repeat className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="font-semibold text-gray-900 mb-2">
            Henüz Tekrarlanan İşlem Yok
          </h3>
          <p className="text-gray-600 mb-6">
            Yeni işlem eklerken &quot;Yinelenen İşlem&quot; seçeneğini işaretleyerek tekrarlanan işlemler oluşturabilirsiniz.
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center space-x-2 bg-[#9bff23] text-black px-6 py-3 rounded-xl font-semibold hover:bg-[#8ee520] transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>İlk İşlemi Ekle</span>
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {frequencies.map(({ key, label, data }) => {
            if (data.length === 0) return null;

            return (
              <div key={key}>
                <div className="flex items-center space-x-2 mb-4">
                  <Repeat className="w-5 h-5 text-[#9bff23]" />
                  <h3 className="font-semibold text-gray-900">{label}</h3>
                  <span className="text-sm text-gray-500">({data.length})</span>
                </div>
                
                <div className="grid gap-4">
                  {data.map(transaction => {
                    const isIncome = transaction.type === 'income';
                    
                    return (
                      <div
                        key={transaction._id}
                        className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-4 flex-1">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                              isIncome ? 'bg-green-50' : 'bg-gray-100'
                            }`}>
                              {isIncome ? (
                                <TrendingUp className="w-6 h-6 text-green-600" />
                              ) : (
                                <TrendingDown className="w-6 h-6 text-gray-700" />
                              )}
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between mb-2">
                                <div className="flex items-center space-x-2">
                                  <Tag className="w-5 h-5 text-gray-400" />
                                  <p className="font-bold text-gray-900">{transaction.category}</p>
                                </div>
                                <span className={`text-xl font-bold ${
                                  isIncome ? 'text-green-600' : 'text-gray-900'
                                }`}>
                                  {isIncome ? '+' : '-'}{getCurrencySymbol(transaction.currency)}{transaction.amount.toFixed(2)}
                                </span>
                              </div>

                              <div className="flex items-center space-x-2 mb-2">
                                <Calendar className="w-4 h-4 text-gray-400" />
                                <span className="text-sm text-gray-600">
                                  {getRecurringDateText(transaction)}
                                </span>
                              </div>
                              
                              {transaction.description && (
                                <p className="text-sm text-gray-600">{transaction.description}</p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 ml-4">
                            <button
                              onClick={() => handleEdit(transaction)}
                              className="text-gray-400 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-blue-50"
                              title="Düzenle"
                            >
                              <Edit2 className="w-5 h-5" />
                            </button>

                            <button
                              onClick={() => deleteRecurringTransaction(transaction._id)}
                              className="text-gray-400 hover:text-red-600 transition-colors p-2 rounded-lg hover:bg-red-50"
                              title="Sil"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modals */}
      {showEditModal && editingTransaction && (
        <ManualTransactionModal
          transaction={editingTransaction}
          onSuccess={handleEditSuccess}
          onClose={() => setShowEditModal(false)}
        />
      )}

      {showAddModal && (
        <ManualTransactionModal
          onSuccess={handleAddSuccess}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </section>
  );
}