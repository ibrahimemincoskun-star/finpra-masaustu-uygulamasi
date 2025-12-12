import { useState } from 'react';
import { Trash2, Edit2 } from 'lucide-react';
import ManualTransactionModal from './ManualTransactionModal';
import { ENV } from '../config/env';

type Transaction = {
  _id: string;
  category: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  date: string;
};

type TransactionTableProps = {
  transactions: Transaction[];
  isLoading: boolean;
  onRefresh: () => void;
};

export default function TransactionTable({ transactions, isLoading, onRefresh }: TransactionTableProps) {
  const formatCurrency = (number: number) => {
    return number.toLocaleString('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      minimumFractionDigits: 2,
    });
  };

  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
    });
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

  const handleDelete = async (id: string) => {
    if (!confirm('Bu işlemi silmek istediğinizden emin misiniz?')) return;

    try {
      const response = await fetch(`${ENV.API_URL}/api/transactions/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('authToken')}`,
        },
      });

      if (response.ok) {
        alert('İşlem silindi.');
        onRefresh();
      } else if (response.status === 401) {
        localStorage.removeItem('authToken');
        window.location.href = 'login-register-form.html';
      } else {
        alert('Silme başarısız.');
      }
    } catch (error) {
      console.error('Silme hatası:', error);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Detaylı İşlem Listesi</h3>
        <div className="flex space-x-2">
          <button className="text-gray-500 hover:text-[#FB0000] p-2 rounded-lg bg-gray-50 transition">
            <Filter className="w-5 h-5" />
          </button>
          <button className="text-gray-500 hover:text-[#FB0000] p-2 rounded-lg bg-gray-50 transition">
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {isLoading ? (
          <div className="p-8 text-center text-gray-500">
            Veriler yükleniyor...
          </div>
        ) : transactions.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            Henüz kaydedilmiş işleminiz yok.
          </div>
        ) : (
          transactions.map((t) => {
            const IconComponent = getCategoryIcon(t.category);
            return (
              <div
                key={t._id}
                className="group bg-white hover:bg-gray-50 border border-gray-100 rounded-2xl p-4 transition-all duration-200 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  {/* Left Side - Icon & Details */}
                  <div className="flex items-center space-x-4 flex-1">
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-full flex items-center justify-center bg-black">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>

                    {/* Title & Subtitle */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 truncate">
                        {t.category}
                      </h4>
                      <p className="text-sm text-gray-500 truncate">
                        {t.description || 'Açıklama Yok'}
                      </p>
                    </div>
                  </div>

                  {/* Right Side - Amount & Time */}
                  <div className="flex items-center space-x-4">
                    {/* Amount */}
                    <div className="text-right">
                      <p className={`font-semibold ${
                        t.type === 'income' ? 'text-[#9bff23]' : 'text-[#FB0000]'
                      }`}>
                        {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatTime(t.date)}
                      </p>
                    </div>

                    {/* Delete Button */}
                    <button
                      onClick={() => handleDelete(t._id)}
                      className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-[#FB0000] transition-all p-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}