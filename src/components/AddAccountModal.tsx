import { useState } from 'react';
import { X, CreditCard, Wallet, PiggyBank, TrendingUp, DollarSign, Tag, Building2, Bitcoin, PieChart as PieChartIcon, BarChart3 } from 'lucide-react';

type AccountType = 'credit' | 'bank' | 'savings' | 'investment';
type InvestmentType = 'crypto' | 'fund' | 'stock';

type AddAccountModalProps = {
  onClose: () => void;
  onAccountAdded: (account: {
    id: string;
    name: string;
    type: AccountType;
    balance: number;
    currency: 'TRY' | 'USD' | 'EUR' | 'GBP' | 'MKD';
    color: string;
    lastUpdate: string;
    currentStatement?: number; // For credit cards
    statementDate?: string; // For credit cards
    dueDate?: string; // For credit cards
    investmentType?: InvestmentType; // For investments
    investmentName?: string; // For investments
  }) => void;
  type?: AccountType; // Default selected type
};

export default function AddAccountModal({ onClose, onAccountAdded, type: defaultType }: AddAccountModalProps) {
  const [name, setName] = useState('');
  const [type, setType] = useState<AccountType>(defaultType || 'bank');
  const [balance, setBalance] = useState('');
  const [currency, setCurrency] = useState<'TRY' | 'USD' | 'EUR' | 'GBP' | 'MKD'>('TRY');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');
  
  // Credit card specific fields
  const [currentStatement, setCurrentStatement] = useState('');
  const [statementDate, setStatementDate] = useState('');
  const [dueDate, setDueDate] = useState('');

  // Investment specific fields
  const [investmentType, setInvestmentType] = useState<InvestmentType>('crypto');
  const [investmentName, setInvestmentName] = useState('');

  // Popular cryptocurrencies list
  const cryptoList = [
    { symbol: 'BTC', name: 'Bitcoin' },
    { symbol: 'ETH', name: 'Ethereum' },
    { symbol: 'USDT', name: 'Tether' },
    { symbol: 'BNB', name: 'Binance Coin' },
    { symbol: 'SOL', name: 'Solana' },
    { symbol: 'XRP', name: 'Ripple' },
    { symbol: 'USDC', name: 'USD Coin' },
    { symbol: 'ADA', name: 'Cardano' },
    { symbol: 'AVAX', name: 'Avalanche' },
    { symbol: 'DOGE', name: 'Dogecoin' },
    { symbol: 'TRX', name: 'TRON' },
    { symbol: 'DOT', name: 'Polkadot' },
    { symbol: 'MATIC', name: 'Polygon' },
    { symbol: 'LINK', name: 'Chainlink' },
    { symbol: 'SHIB', name: 'Shiba Inu' },
    { symbol: 'UNI', name: 'Uniswap' },
    { symbol: 'LTC', name: 'Litecoin' },
    { symbol: 'ATOM', name: 'Cosmos' },
    { symbol: 'XLM', name: 'Stellar' },
    { symbol: 'ALGO', name: 'Algorand' },
  ];

  const accountTypes = [
    { 
      id: 'credit' as AccountType, 
      label: 'Kredi Kartı', 
      icon: <CreditCard className="w-6 h-6" />,
      description: 'Kredi kartı hesabınız'
    },
    { 
      id: 'bank' as AccountType, 
      label: 'Banka Hesabı', 
      icon: <Building2 className="w-6 h-6" />,
      description: 'Banka vadesiz veya cari hesap'
    },
    { 
      id: 'savings' as AccountType, 
      label: 'Birikim Hesabı', 
      icon: <PiggyBank className="w-6 h-6" />,
      description: 'Vadeli hesap veya birikim'
    },
    { 
      id: 'investment' as AccountType, 
      label: 'Yatırım Hesabı', 
      icon: <TrendingUp className="w-6 h-6" />,
      description: 'Hisse, fon veya kripto'
    },
  ];

  const currencies = [
    { code: 'TRY' as const, symbol: '₺', name: 'Türk Lirası' },
    { code: 'USD' as const, symbol: '$', name: 'Dolar' },
    { code: 'EUR' as const, symbol: '€', name: 'Euro' },
    { code: 'GBP' as const, symbol: '£', name: 'Sterlin' },
    { code: 'MKD' as const, symbol: 'ден', name: 'Makedon Denarı' },
  ];

  const colors = [
    { name: 'Mavi', class: 'bg-blue-500' },
    { name: 'Yeşil', class: 'bg-green-500' },
    { name: 'Mor', class: 'bg-purple-500' },
    { name: 'Turuncu', class: 'bg-orange-500' },
    { name: 'Kırmızı', class: 'bg-red-500' },
    { name: 'Pembe', class: 'bg-pink-500' },
    { name: 'İndigo', class: 'bg-indigo-500' },
    { name: 'Sarı', class: 'bg-yellow-500' },
    { name: 'Cyan', class: 'bg-cyan-500' },
    { name: 'Gri', class: 'bg-gray-500' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    if (!name.trim()) {
      setMessage('Hesap adı gereklidir.');
      setMessageType('error');
      return;
    }

    if (!balance || parseFloat(balance) < 0) {
      setMessage('Geçerli bir bakiye giriniz.');
      setMessageType('error');
      return;
    }

    // Investment specific validations
    if (type === 'investment') {
      if (!investmentName.trim()) {
        setMessage('Yatırım adı gereklidir.');
        setMessageType('error');
        return;
      }
    }

    // Credit card specific validations
    if (type === 'credit') {
      if (!currentStatement || parseFloat(currentStatement) < 0) {
        setMessage('Geçerli bir şimdiki fatura tutarı giriniz.');
        setMessageType('error');
        return;
      }

      if (parseFloat(currentStatement) > parseFloat(balance)) {
        setMessage('Şimdiki fatura toplam borçtan büyük olamaz.');
        setMessageType('error');
        return;
      }

      if (!statementDate) {
        setMessage('Fatura tarihi gereklidir.');
        setMessageType('error');
        return;
      }

      if (!dueDate) {
        setMessage('Son ödeme tarihi gereklidir.');
        setMessageType('error');
        return;
      }

      // Check if due date is after statement date
      if (new Date(dueDate) <= new Date(statementDate)) {
        setMessage('Son ödeme tarihi fatura tarihinden sonra olmalıdır.');
        setMessageType('error');
        return;
      }
    }

    const newAccount = {
      id: Date.now().toString(),
      name: name.trim(),
      type,
      balance: parseFloat(balance),
      currency,
      color: 'bg-gray-500', // Default neutral color
      lastUpdate: 'Şimdi',
      currentStatement: type === 'credit' ? parseFloat(currentStatement) : undefined,
      statementDate: type === 'credit' ? statementDate : undefined,
      dueDate: type === 'credit' ? dueDate : undefined,
      investmentType: type === 'investment' ? investmentType : undefined,
      investmentName: type === 'investment' ? investmentName : undefined,
    };

    // Save to localStorage
    const existingAccounts = JSON.parse(localStorage.getItem('finpraAccounts') || '[]');
    existingAccounts.push(newAccount);
    localStorage.setItem('finpraAccounts', JSON.stringify(existingAccounts));
    window.dispatchEvent(new Event('accountsUpdated'));

    onAccountAdded(newAccount);
    setMessage('Hesap başarıyla eklendi!');
    setMessageType('success');
    
    setTimeout(() => {
      onClose();
    }, 1000);
  };

  const getAccountIcon = (accountType: AccountType) => {
    const found = accountTypes.find(t => t.id === accountType);
    return found ? found.icon : <Wallet className="w-6 h-6" />;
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
              {getAccountIcon(type)}
            </div>
            <div>
              <h3 className="text-2xl font-bold">Yeni Hesap Ekle</h3>
              <p className="text-white/80 text-sm">
                Finansal hesabınızı sisteme kaydedin
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Account Type Selection */}
          <div>
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
              <Tag className="w-4 h-4" />
              <span>Hesap Tipi</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {accountTypes.map((accountType) => (
                <button
                  key={accountType.id}
                  type="button"
                  onClick={() => setType(accountType.id)}
                  className={`p-4 rounded-xl text-left transition-all border-2 ${
                    type === accountType.id
                      ? 'bg-red-50 border-[#FB0000]'
                      : 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <div className={`${
                      type === accountType.id ? 'text-[#FB0000]' : 'text-gray-600'
                    }`}>
                      {accountType.icon}
                    </div>
                    <p className={`font-semibold ${
                      type === accountType.id ? 'text-[#FB0000]' : 'text-gray-700'
                    }`}>
                      {accountType.label}
                    </p>
                  </div>
                  <p className="text-xs text-gray-500">{accountType.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Account Name */}
          <div>
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
              <Tag className="w-4 h-4" />
              <span>Hesap Adı</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Örn: Akbank Vadesiz, Nakit Cüzdan..."
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#FB0000] focus:border-[#FB0000] bg-white"
            />
          </div>

          {/* Balance and Currency */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border-2 border-gray-200">
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
              <DollarSign className="w-4 h-4" />
              <span>
                {type === 'credit' 
                  ? 'Toplam Borç (Anapara + İleri Tarihli)' 
                  : type === 'investment'
                  ? 'Miktar (Adet/Birim)'
                  : 'Başlangıç Bakiyesi'}
              </span>
            </label>
            <div className="flex items-center space-x-3">
              <div className="relative flex-1">
                <input
                  type="number"
                  value={balance}
                  onChange={(e) => setBalance(e.target.value)}
                  required
                  min="0"
                  step={type === 'investment' ? '0.00000001' : '0.01'}
                  placeholder={type === 'investment' ? 'Örn: 0.5, 100, 500...' : '0.00'}
                  className="w-full text-4xl font-bold px-4 py-4 border-2 border-gray-300 rounded-2xl focus:ring-2 focus:ring-[#FB0000] focus:border-[#FB0000] bg-white"
                />
              </div>
              {type !== 'investment' && (
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as 'TRY' | 'USD' | 'EUR' | 'GBP' | 'MKD')}
                  className="px-4 py-4 border-2 border-gray-300 rounded-2xl focus:ring-2 focus:ring-[#FB0000] focus:border-[#FB0000] bg-white font-semibold text-gray-700"
                >
                  {currencies.map((curr) => (
                    <option key={curr.code} value={curr.code}>
                      {curr.symbol} {curr.code}
                    </option>
                  ))}
                </select>
              )}
            </div>
            {type === 'credit' && (
              <p className="text-xs text-gray-500 mt-2">
                Bu tutar güncel ekstre + ileri tarihli harcamaların toplamıdır
              </p>
            )}
            {type === 'investment' && (
              <p className="text-xs text-gray-500 mt-2">
                Sahip olduğunuz toplam miktar (adet veya birim olarak)
              </p>
            )}
          </div>

          {/* Credit Card Current Statement */}
          {type === 'credit' && (
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border-2 border-red-200">
              <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                <CreditCard className="w-4 h-4" />
                <span>Güncel Ekstre Tutarı</span>
              </label>
              <div className="relative flex-1">
                <input
                  type="number"
                  value={currentStatement}
                  onChange={(e) => setCurrentStatement(e.target.value)}
                  required
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  className="w-full text-4xl font-bold px-4 py-4 border-2 border-gray-300 rounded-2xl focus:ring-2 focus:ring-[#FB0000] focus:border-[#FB0000] bg-white"
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Ekstre dönemi içinde yapılan harcamalar
              </p>
            </div>
          )}

          {/* Credit Card Statement Date */}
          {type === 'credit' && (
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border-2 border-blue-200">
                <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                  <Tag className="w-4 h-4" />
                  <span>Ekstre Kesim Tarihi</span>
                </label>
                <div className="relative flex-1">
                  <input
                    type="date"
                    value={statementDate}
                    onChange={(e) => setStatementDate(e.target.value)}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-2xl focus:ring-2 focus:ring-[#FB0000] focus:border-[#FB0000] bg-white font-semibold"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Fatura kesim günü
                </p>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border-2 border-red-200">
                <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                  <Tag className="w-4 h-4" />
                  <span>Son Ödeme Tarihi</span>
                </label>
                <div className="relative flex-1">
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-2xl focus:ring-2 focus:ring-[#FB0000] focus:border-[#FB0000] bg-white font-semibold"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Ödeme son tarihi
                </p>
              </div>
            </div>
          )}

          {/* Investment Type and Name */}
          {type === 'investment' && (
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border-2 border-blue-200">
                <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                  <Tag className="w-4 h-4" />
                  <span>Yatırım Tipi</span>
                </label>
                <div className="relative flex-1">
                  <select
                    value={investmentType}
                    onChange={(e) => {
                      setInvestmentType(e.target.value as InvestmentType);
                      setInvestmentName(''); // Reset investment name when type changes
                    }}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-2xl focus:ring-2 focus:ring-[#FB0000] focus:border-[#FB0000] bg-white font-semibold"
                  >
                    <option value="crypto">Kripto</option>
                    <option value="fund">Fon</option>
                    <option value="stock">Hisse</option>
                  </select>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Yatırım tipinizi seçin
                </p>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border-2 border-red-200">
                <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                  <Tag className="w-4 h-4" />
                  <span>Yatırım Adı</span>
                </label>
                <div className="relative flex-1">
                  {investmentType === 'crypto' ? (
                    <select
                      value={investmentName}
                      onChange={(e) => setInvestmentName(e.target.value)}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-2xl focus:ring-2 focus:ring-[#FB0000] focus:border-[#FB0000] bg-white font-semibold"
                    >
                      <option value="">Kripto seçin...</option>
                      {cryptoList.map((crypto) => (
                        <option key={crypto.symbol} value={crypto.name}>
                          {crypto.symbol} - {crypto.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={investmentName}
                      onChange={(e) => setInvestmentName(e.target.value)}
                      required
                      placeholder={investmentType === 'fund' ? 'Örn: Garanti Portföy...' : 'Örn: THYAO, ASELS...'}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-2xl focus:ring-2 focus:ring-[#FB0000] focus:border-[#FB0000] bg-white font-semibold"
                    />
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {investmentType === 'crypto' ? 'Kripto para biriminizi seçin' : 'Yatırım adınızı girin'}
                </p>
              </div>
            </div>
          )}

          {/* Submit Button - Black */}
          <button
            type="submit"
            disabled={!name || !balance}
            className="w-full py-4 rounded-2xl font-bold text-lg transition-all shadow-lg bg-black hover:bg-[#535353] text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Hesabı Ekle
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