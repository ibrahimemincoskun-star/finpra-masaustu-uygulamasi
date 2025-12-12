import { useState, useEffect } from 'react';
import { X, TrendingUp, TrendingDown, Sparkles, Calendar, DollarSign, FileText, Search, Clock, Repeat } from 'lucide-react';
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

type ManualTransactionModalProps = {
  onClose: () => void;
  onSuccess: () => void;
  transaction?: Transaction;
};

export default function ManualTransactionModal({ onClose, onSuccess, transaction }: ManualTransactionModalProps) {
  const isEditMode = !!transaction;
  
  const [transactionType, setTransactionType] = useState<'income' | 'expense'>(transaction?.type || 'expense');
  const [category, setCategory] = useState(transaction?.category || '');
  const [amount, setAmount] = useState(transaction?.amount.toString() || '');
  const [currency, setCurrency] = useState(transaction?.currency || 'TRY');
  const [date, setDate] = useState(
    transaction?.date 
      ? new Date(transaction.date).toISOString().substring(0, 10) 
      : new Date().toISOString().substring(0, 10)
  );
  const [description, setDescription] = useState(transaction?.description || '');
  const [isRecurring, setIsRecurring] = useState(transaction?.isRecurring || false);
  const [frequency, setFrequency] = useState(transaction?.frequency || 'monthly');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');
  const [step, setStep] = useState<1 | 2>(1);
  const [searchQuery, setSearchQuery] = useState('');

  const incomeCategories = [
    'Maaş ve Ücretler',
    'İkramiye/Prim',
    'Serbest Çalışma (Freelance) Geliri',
    'Danışmanlık Ücreti',
    'Faiz Geliri',
    'Temettü Geliri',
    'Kira Geliri',
    'Sermaye Kazancı (Varlık Satış Karı)',
    'Ek İş/Yan Gelirler',
    'Alınan Hediyeler',
    'Borç Geri Ödemesi (Size Ödenen)',
    'Sosyal Yardımlar/Emekli Maaşı',
    'İade Ödemeleri (Harcama İadesi)',
    'Diğer Gelirler',
  ];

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    // Tarihi şu anki saat ile birleştir
    const currentDateTime = new Date();
    const [year, month, day] = date.split('-');
    currentDateTime.setFullYear(parseInt(year), parseInt(month) - 1, parseInt(day));
    
    const transactionData = {
      type: transactionType,
      category,
      amount: parseFloat(amount),
      currency,
      description,
      date: currentDateTime.toISOString(),
      isRecurring,
      frequency,
    };

    try {
      const token = localStorage.getItem('authToken');
      
      // Demo mode
      if (!token || token.startsWith('demo-token')) {
        const existingTransactions = JSON.parse(localStorage.getItem('demoTransactions') || '[]');
        
        if (isEditMode && transaction) {
          // Update existing transaction
          const updatedTransactions = existingTransactions.map((t: Transaction) =>
            t._id === transaction._id ? { ...transactionData, _id: transaction._id } : t
          );
          localStorage.setItem('demoTransactions', JSON.stringify(updatedTransactions));
          setMessage('İşlem başarıyla güncellendi.');
        } else {
          // Create new transaction
          const localTransaction = {
            ...transactionData,
            _id: 'local-' + Date.now(),
          };
          existingTransactions.push(localTransaction);
          localStorage.setItem('demoTransactions', JSON.stringify(existingTransactions));
          setMessage('İşlem başarıyla kaydedildi.');
        }
        
        setMessageType('success');
        onSuccess();
        setTimeout(() => onClose(), 1500);
        return;
      }

      // Real API call
      const url = isEditMode && transaction
        ? `${ENV.API_URL}/api/transactions/${transaction._id}`
        : `${ENV.API_URL}/api/transactions`;
      
      const method = isEditMode ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(transactionData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(isEditMode ? 'İşlem başarıyla güncellendi.' : 'İşlem başarıyla kaydedildi.');
        setMessageType('success');
        onSuccess();
        setTimeout(() => onClose(), 1500);
      } else if (response.status === 401) {
        localStorage.removeItem('authToken');
        window.location.href = 'login-register-form.html';
      } else {
        setMessage(`Hata: ${data.message || 'Kayıt başarısız.'}` );
        setMessageType('error');
      }
    } catch (error) {
      // Demo mode fallback
      const existingTransactions = JSON.parse(localStorage.getItem('demoTransactions') || '[]');
      
      if (isEditMode && transaction) {
        const updatedTransactions = existingTransactions.map((t: Transaction) =>
          t._id === transaction._id ? { ...transactionData, _id: transaction._id } : t
        );
        localStorage.setItem('demoTransactions', JSON.stringify(updatedTransactions));
        setMessage('İşlem başarıyla güncellendi.');
      } else {
        const localTransaction = {
          ...transactionData,
          _id: 'local-' + Date.now(),
        };
        existingTransactions.push(localTransaction);
        localStorage.setItem('demoTransactions', JSON.stringify(existingTransactions));
        setMessage('İşlem başarıyla kaydedildi.');
      }
      
      setMessageType('success');
      onSuccess();
      setTimeout(() => onClose(), 1500);
    }
  };

  const currencies = [
    { code: 'TRY', symbol: '₺', name: 'Türk Lirası' },
    { code: 'USD', symbol: '$', name: 'Dolar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'Sterlin' },
  ];

  const currentCategories = transactionType === 'income' ? incomeCategories : expenseCategories;
  
  // Filter categories based on search query
  const filteredCategories = currentCategories.filter(cat =>
    cat.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Check if selected date is in the future
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  selectedDate.setHours(0, 0, 0, 0);
  const isFutureDate = selectedDate > today;

  // Helper to get quick date options
  const getQuickDateOption = (daysOffset: number) => {
    const d = new Date();
    d.setDate(d.getDate() + daysOffset);
    return d.toISOString().substring(0, 10);
  };

  return (
    <div className="modal-bg fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/20">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header - Black */}
        <div className="relative p-6 bg-black">
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 text-white/80 hover:text-white transition"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="flex items-center space-x-3 text-white">
            <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              {transactionType === 'income' ? (
                <TrendingUp className="w-7 h-7" />
              ) : (
                <TrendingDown className="w-7 h-7" />
              )}
            </div>
            <div>
              <h3 className="text-2xl font-bold">
                {isEditMode ? 'İşlemi Düzenle' : 'Yeni İşlem Ekle'}
              </h3>
              <p className="text-white/80 text-sm">
                {transactionType === 'income' ? 'Gelir' : 'Gider'} kaydı {isEditMode ? 'düzenleyin' : 'oluşturun'}
              </p>
            </div>
          </div>

          {/* Type Toggle - Updated styling for black header */}
          <div className="mt-6 flex space-x-2 p-1 bg-white/10 backdrop-blur-sm rounded-2xl">
            <button
              type="button"
              onClick={() => {
                setTransactionType('expense');
                setCategory('');
                setSearchQuery('');
              }}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                transactionType === 'expense'
                  ? 'bg-white text-red-600 shadow-lg'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <TrendingDown className="w-5 h-5" />
                <span>Gider</span>
              </div>
            </button>
            <button
              type="button"
              onClick={() => {
                setTransactionType('income');
                setCategory('');
                setSearchQuery('');
              }}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                transactionType === 'income'
                  ? 'bg-white text-green-600 shadow-lg'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>Gelir</span>
              </div>
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-240px)]">
          {/* Amount - Featured */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border-2 border-gray-200">
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
              <DollarSign className="w-4 h-4" />
              <span>Tutar</span>
            </label>
            <div className="flex items-center space-x-3">
              <div className="relative flex-1">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                  min="0.01"
                  step="0.01"
                  placeholder="0.00"
                  className="w-full text-4xl font-bold px-4 py-4 border-2 border-gray-300 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                />
              </div>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="px-4 py-4 border-2 border-gray-300 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white font-semibold text-gray-700"
              >
                {currencies.map((curr) => (
                  <option key={curr.code} value={curr.code}>
                    {curr.symbol} {curr.code}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category Selection - Card Grid */}
          <div>
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
              <Sparkles className="w-4 h-4" />
              <span>Kategori Seçin</span>
            </label>
            
            {/* Search Bar */}
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Kategori ara..."
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Category Grid */}
            <div className="grid grid-cols-2 gap-3 max-h-64 overflow-y-auto p-1">
              {filteredCategories.length > 0 ? (
                filteredCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`p-4 rounded-xl text-left transition-all border-2 ${
                      category === cat
                        ? transactionType === 'income'
                          ? 'bg-green-50 border-green-500 text-green-700'
                          : 'bg-red-50 border-red-500 text-red-700'
                        : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="font-medium text-sm">{cat}</div>
                  </button>
                ))
              ) : (
                <div className="col-span-2 text-center py-8 text-gray-500">
                  <Search className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">Kategori bulunamadı</p>
                  <p className="text-xs text-gray-400 mt-1">Farklı bir arama deneyin</p>
                </div>
              )}
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
              <Calendar className="w-4 h-4" />
              <span>İşlem Tarihi</span>
            </label>
            
            {/* Quick Date Buttons */}
            <div className="grid grid-cols-4 gap-2 mb-3">
              <button
                type="button"
                onClick={() => setDate(getQuickDateOption(0))}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  date === getQuickDateOption(0)
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Bugün
              </button>
              <button
                type="button"
                onClick={() => setDate(getQuickDateOption(-1))}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  date === getQuickDateOption(-1)
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Dün
              </button>
              <button
                type="button"
                onClick={() => setDate(getQuickDateOption(7))}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  date === getQuickDateOption(7)
                    ? 'bg-purple-600 text-white'
                    : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
                }`}
              >
                +7 Gün
              </button>
              <button
                type="button"
                onClick={() => setDate(getQuickDateOption(30))}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  date === getQuickDateOption(30)
                    ? 'bg-purple-600 text-white'
                    : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
                }`}
              >
                +30 Gün
              </button>
            </div>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
            />
            
            {/* Future Date Warning */}
            {isFutureDate && (
              <div className="mt-3 flex items-start space-x-2 p-3 bg-purple-50 border border-purple-200 rounded-xl">
                <Clock className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-purple-900">Gelecek Tarihli İşlem</p>
                  <p className="text-xs text-purple-700 mt-0.5">
                    Bu işlem planlanmış bir işlem olarak kaydedilecektir.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
              <FileText className="w-4 h-4" />
              <span>Açıklama (İsteğe Bağlı)</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Bu işlemle ilgili bir not ekleyin..."
              rows={3}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white resize-none"
            />
          </div>

          {/* Recurring Transaction */}
          <div>
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
              <Repeat className="w-4 h-4" />
              <span>Yinelenen İşlem</span>
            </label>
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={isRecurring}
                onChange={(e) => setIsRecurring(e.target.checked)}
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
              />
              <span className="text-sm">Bu işlemi yinelenen olarak kaydet</span>
            </div>
            {isRecurring && (
              <div className="mt-2">
                <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-1">
                  <Clock className="w-4 h-4" />
                  <span>Yinelenme Sıklığı</span>
                </label>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white font-semibold text-gray-700"
                >
                  <option value="monthly">Aylık</option>
                  <option value="weekly">Haftalık</option>
                  <option value="yearly">Yıllık</option>
                </select>
              </div>
            )}
          </div>

          {/* Submit Button - Black */}
          <button
            type="submit"
            disabled={!category || !amount}
            className="w-full py-4 rounded-2xl font-bold text-lg transition-all shadow-lg bg-black hover:bg-[#535353] text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            İşlemi Kaydet
          </button>

          {message && (
            <div
              className={`p-4 rounded-xl text-center font-medium ${
                messageType === 'success' 
                  ? 'bg-green-50 text-green-700 border-2 border-green-200' 
                  : 'bg-red-50 text-red-700 border-2 border-red-200'
              }`}
            >
              {message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}