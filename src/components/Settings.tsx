import { useState, useEffect } from 'react';
import { User, Lock, Bell, Globe, Shield, Trash2, Eye, EyeOff, Mail, Phone, MapPin, Calendar, Save, X, Check, AlertCircle, CreditCard as CreditCardIcon, Zap, Star, Crown, CheckCircle, Download, TrendingUp, Plus, MoreVertical } from 'lucide-react';
import type { UserProfile } from '../App';

type SettingsProps = {
  userProfile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
};

type PaymentCard = {
  id: string;
  type: 'visa' | 'mastercard' | 'amex';
  last4: string;
  expiry: string;
  holderName: string;
  isDefault: boolean;
};

export default function Settings({ userProfile: initialProfile, onSaveProfile }: SettingsProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'notifications' | 'preferences' | 'subscription'>('profile');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  
  // Profile state
  const [profile, setProfile] = useState<UserProfile>(initialProfile);

  // Update profile state when prop changes
  useEffect(() => {
    setProfile(initialProfile);
  }, [initialProfile]);

  // Subscription state
  const [currentPlan, setCurrentPlan] = useState<'free' | 'premium'>('premium');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  // Payment method state
  const [showAddCardModal, setShowAddCardModal] = useState(false);
  const [paymentCards, setPaymentCards] = useState<PaymentCard[]>([
    { id: '1', type: 'visa', last4: '4242', expiry: '12/25', holderName: 'Ahmet Yılmaz', isDefault: true },
    { id: '2', type: 'mastercard', last4: '5555', expiry: '09/26', holderName: 'Ahmet Yılmaz', isDefault: false },
  ]);
  const [newCard, setNewCard] = useState({
    number: '',
    holderName: '',
    expiry: '',
    cvv: ''
  });
  const [showCardMenu, setShowCardMenu] = useState<string | null>(null);

  // Security state
  const [security, setSecurity] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Notification state
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    transactionAlerts: true,
    weeklyReports: true,
    investmentUpdates: false,
    aiRecommendations: true,
    securityAlerts: true
  });

  // Preferences state
  const [preferences, setPreferences] = useState({
    language: 'tr',
    currency: 'TRY',
    dateFormat: 'DD/MM/YYYY',
    theme: 'light'
  });

  const handleSaveProfile = () => {
    // Save profile logic - önce parent'ı güncelle
    onSaveProfile(profile);
    setSaveMessage('Profil bilgileri başarıyla kaydedildi!');
    setTimeout(() => setSaveMessage(null), 3000);
  };

  const handleChangePassword = () => {
    if (security.newPassword !== security.confirmPassword) {
      setSaveMessage('Şifreler eşleşmiyor!');
      setTimeout(() => setSaveMessage(null), 3000);
      return;
    }
    if (security.newPassword.length < 6) {
      setSaveMessage('Şifre en az 6 karakter olmalıdır!');
      setTimeout(() => setSaveMessage(null), 3000);
      return;
    }
    // Change password logic
    setSaveMessage('Şifre başarıyla değiştirildi!');
    setSecurity({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setTimeout(() => setSaveMessage(null), 3000);
  };

  const handleSaveNotifications = () => {
    localStorage.setItem('notificationSettings', JSON.stringify(notifications));
    setSaveMessage('Bildirim ayarları kaydedildi!');
    setTimeout(() => setSaveMessage(null), 3000);
  };

  const handleSavePreferences = () => {
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
    setSaveMessage('Tercihler kaydedildi!');
    setTimeout(() => setSaveMessage(null), 3000);
  };

  const handleDeleteAccount = () => {
    if (confirm('Hesabınızı silmek istediğinizden emin misiniz? Bu işlem geri alınamaz!')) {
      // Delete account logic
      alert('Hesap silme işlemi başlatıldı. Size email ile bilgi verilecektir.');
    }
  };

  // Payment method handlers
  const handleAddCard = () => {
    if (!newCard.number || !newCard.holderName || !newCard.expiry || !newCard.cvv) {
      setSaveMessage('Lütfen tüm alanları doldurun!');
      setTimeout(() => setSaveMessage(null), 3000);
      return;
    }

    const cardType: 'visa' | 'mastercard' | 'amex' = 
      newCard.number.startsWith('4') ? 'visa' : 
      newCard.number.startsWith('5') ? 'mastercard' : 'amex';

    const newPaymentCard: PaymentCard = {
      id: Date.now().toString(),
      type: cardType,
      last4: newCard.number.slice(-4),
      expiry: newCard.expiry,
      holderName: newCard.holderName,
      isDefault: paymentCards.length === 0
    };

    setPaymentCards([...paymentCards, newPaymentCard]);
    setNewCard({ number: '', holderName: '', expiry: '', cvv: '' });
    setShowAddCardModal(false);
    setSaveMessage('Kart başarıyla eklendi!');
    setTimeout(() => setSaveMessage(null), 3000);
  };

  const handleDeleteCard = (cardId: string) => {
    setPaymentCards(paymentCards.filter(c => c.id !== cardId));
    setShowCardMenu(null);
    setSaveMessage('Kart başarıyla silindi!');
    setTimeout(() => setSaveMessage(null), 3000);
  };

  const handleSetDefaultCard = (cardId: string) => {
    setPaymentCards(paymentCards.map(c => ({
      ...c,
      isDefault: c.id === cardId
    })));
    setShowCardMenu(null);
    setSaveMessage('Varsayılan kart güncellendi!');
    setTimeout(() => setSaveMessage(null), 3000);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.slice(0, 2) + '/' + v.slice(2, 4);
    }
    return v;
  };

  const getCardBrandColor = (type: 'visa' | 'mastercard' | 'amex') => {
    switch (type) {
      case 'visa':
        return 'from-blue-600 to-blue-400';
      case 'mastercard':
        return 'from-red-600 to-orange-500';
      case 'amex':
        return 'from-blue-800 to-blue-600';
      default:
        return 'from-gray-600 to-gray-400';
    }
  };

  const getCardBrandName = (type: 'visa' | 'mastercard' | 'amex') => {
    switch (type) {
      case 'visa':
        return 'VISA';
      case 'mastercard':
        return 'MC';
      case 'amex':
        return 'AMEX';
      default:
        return 'CARD';
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profil Bilgileri', icon: <User className="w-5 h-5" /> },
    { id: 'security', label: 'Güvenlik', icon: <Lock className="w-5 h-5" /> },
    { id: 'notifications', label: 'Bildirimler', icon: <Bell className="w-5 h-5" /> },
    { id: 'preferences', label: 'Tercihler', icon: <Globe className="w-5 h-5" /> },
    { id: 'subscription', label: 'Abonelik', icon: <CreditCardIcon className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Ayarlar</h1>
          <p className="text-gray-600">Hesap bilgilerinizi ve tercihlerinizi yönetin</p>
        </div>

        {/* Add Card Modal */}
        {showAddCardModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Yeni Kart Ekle</h3>
                <button
                  onClick={() => {
                    setShowAddCardModal(false);
                    setNewCard({ number: '', holderName: '', expiry: '', cvv: '' });
                  }}
                  className="text-gray-400 hover:text-gray-600 transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Kart Numarası
                  </label>
                  <input
                    type="text"
                    value={newCard.number}
                    onChange={(e) => setNewCard({ ...newCard, number: formatCardNumber(e.target.value) })}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#9bff23] focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Kart Sahibinin Adı
                  </label>
                  <input
                    type="text"
                    value={newCard.holderName}
                    onChange={(e) => setNewCard({ ...newCard, holderName: e.target.value.toUpperCase() })}
                    placeholder="AHMET YILMAZ"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#9bff23] focus:outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Son Kullanma Tarihi
                    </label>
                    <input
                      type="text"
                      value={newCard.expiry}
                      onChange={(e) => setNewCard({ ...newCard, expiry: formatExpiry(e.target.value) })}
                      placeholder="MM/YY"
                      maxLength={5}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#9bff23] focus:outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      value={newCard.cvv}
                      onChange={(e) => setNewCard({ ...newCard, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })}
                      placeholder="123"
                      maxLength={3}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#9bff23] focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => {
                      setShowAddCardModal(false);
                      setNewCard({ number: '', holderName: '', expiry: '', cvv: '' });
                    }}
                    className="flex-1 px-6 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all"
                  >
                    İptal
                  </button>
                  <button
                    onClick={handleAddCard}
                    className="flex-1 px-6 py-3 bg-[#9bff23] text-black rounded-xl font-semibold hover:bg-[#8ae620] transition-all"
                  >
                    Kart Ekle
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Save Message */}
        {saveMessage && (
          <div className={`mb-6 p-4 rounded-xl flex items-center space-x-3 ${
            saveMessage.includes('başarıyla') || saveMessage.includes('kaydedildi')
              ? 'bg-green-50 border border-green-200'
              : 'bg-red-50 border border-red-200'
          }`}>
            {saveMessage.includes('başarıyla') || saveMessage.includes('kaydedildi') ? (
              <Check className="w-5 h-5 text-green-600" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600" />
            )}
            <span className={`text-sm font-medium ${
              saveMessage.includes('başarıyla') || saveMessage.includes('kaydedildi')
                ? 'text-green-700'
                : 'text-red-700'
            }`}>
              {saveMessage}
            </span>
          </div>
        )}

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Tabs Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all mb-1 ${
                    activeTab === tab.id
                      ? 'bg-black text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {tab.icon}
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-8">
              
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Profil Bilgileri</h2>
                      <p className="text-gray-600 mt-1">Kişisel bilgilerinizi güncelleyin</p>
                    </div>
                  </div>

                  {/* Avatar Section */}
                  <div className="flex items-center space-x-6 pb-6 border-b border-gray-200">
                    <div className="w-24 h-24 bg-gradient-to-br from-[#9bff23] to-green-500 rounded-full flex items-center justify-center">
                      <span className="text-3xl font-bold text-black">
                        {profile.firstName[0]}{profile.lastName[0]}
                      </span>
                    </div>
                    <div>
                      <button className="px-4 py-2 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-all">
                        Fotoğraf Yükle
                      </button>
                      <p className="text-sm text-gray-500 mt-2">JPG, PNG veya GIF (max. 2MB)</p>
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4" />
                          <span>Ad</span>
                        </div>
                      </label>
                      <input
                        type="text"
                        value={profile.firstName}
                        onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#9bff23] focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4" />
                          <span>Soyad</span>
                        </div>
                      </label>
                      <input
                        type="text"
                        value={profile.lastName}
                        onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#9bff23] focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4" />
                          <span>Email</span>
                        </div>
                      </label>
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#9bff23] focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4" />
                          <span>Telefon</span>
                        </div>
                      </label>
                      <input
                        type="tel"
                        value={profile.phone}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#9bff23] focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>Şehir</span>
                        </div>
                      </label>
                      <input
                        type="text"
                        value={profile.city}
                        onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#9bff23] focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>Doğum Tarihi</span>
                        </div>
                      </label>
                      <input
                        type="date"
                        value={profile.birthDate}
                        onChange={(e) => setProfile({ ...profile, birthDate: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#9bff23] focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-200 flex justify-end space-x-3">
                    <button className="px-6 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all">
                      İptal
                    </button>
                    <button 
                      onClick={handleSaveProfile}
                      className="px-6 py-3 bg-[#9bff23] text-black rounded-xl font-semibold hover:bg-[#8ae620] transition-all flex items-center space-x-2"
                    >
                      <Save className="w-5 h-5" />
                      <span>Değişiklikleri Kaydet</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Security Tab */}
              {activeTab === 'security' && (
                <div className="space-y-6">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Güvenlik</h2>
                    <p className="text-gray-600 mt-1">Şifre ve güvenlik ayarlarınızı yönetin</p>
                  </div>

                  {/* Password Change */}
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center space-x-2">
                      <Lock className="w-5 h-5" />
                      <span>Şifre Değiştir</span>
                    </h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Mevcut Şifre
                        </label>
                        <div className="relative">
                          <input
                            type={showCurrentPassword ? 'text' : 'password'}
                            value={security.currentPassword}
                            onChange={(e) => setSecurity({ ...security, currentPassword: e.target.value })}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#9bff23] focus:outline-none transition-all pr-12"
                            placeholder="Mevcut şifrenizi girin"
                          />
                          <button
                            type="button"
                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          >
                            {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Yeni Şifre
                        </label>
                        <div className="relative">
                          <input
                            type={showNewPassword ? 'text' : 'password'}
                            value={security.newPassword}
                            onChange={(e) => setSecurity({ ...security, newPassword: e.target.value })}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#9bff23] focus:outline-none transition-all pr-12"
                            placeholder="Yeni şifrenizi girin"
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          >
                            {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Yeni Şifre (Tekrar)
                        </label>
                        <input
                          type="password"
                          value={security.confirmPassword}
                          onChange={(e) => setSecurity({ ...security, confirmPassword: e.target.value })}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#9bff23] focus:outline-none transition-all"
                          placeholder="Yeni şifrenizi tekrar girin"
                        />
                      </div>

                      <button
                        onClick={handleChangePassword}
                        className="w-full px-6 py-3 bg-black text-white rounded-xl font-semibold hover:bg-gray-800 transition-all"
                      >
                        Şifreyi Değiştir
                      </button>
                    </div>
                  </div>

                  {/* Two Factor Authentication */}
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2 flex items-center space-x-2">
                          <Shield className="w-5 h-5" />
                          <span>İki Faktörlü Doğrulama</span>
                        </h3>
                        <p className="text-sm text-gray-600">
                          Hesabınıza ekstra bir güvenlik katmanı ekleyin
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-[#9bff23] text-black rounded-lg font-medium hover:bg-[#8ae620] transition-all">
                        Etkinleştir
                      </button>
                    </div>
                  </div>

                  {/* Active Sessions */}
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-4">Aktif Oturumlar</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
                        <div>
                          <p className="font-medium text-gray-900">Chrome - İstanbul, Turkey</p>
                          <p className="text-sm text-gray-500">Bu cihaz - Son etkinlik: şimdi</p>
                        </div>
                        <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                          Aktif
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Delete Account */}
                  <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                    <h3 className="font-bold text-red-900 mb-2 flex items-center space-x-2">
                      <Trash2 className="w-5 h-5" />
                      <span>Hesabı Sil</span>
                    </h3>
                    <p className="text-sm text-red-700 mb-4">
                      Hesabınızı kalıcı olarak silmek istiyorsanız, tüm verileriniz geri getirilemez şekilde silinecektir.
                    </p>
                    <button
                      onClick={handleDeleteAccount}
                      className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-all"
                    >
                      Hesabımı Sil
                    </button>
                  </div>
                </div>
              )}

              {/* Notifications Tab */}
              {activeTab === 'notifications' && (
                <div className="space-y-6">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Bildirimler</h2>
                    <p className="text-gray-600 mt-1">Hangi bildirimleri almak istediğinizi seçin</p>
                  </div>

                  <div className="space-y-4">
                    {[
                      { key: 'emailNotifications', label: 'Email Bildirimleri', desc: 'Tüm email bildirimlerini al' },
                      { key: 'transactionAlerts', label: 'İşlem Uyarıları', desc: 'Her işlem için anında bildirim' },
                      { key: 'weeklyReports', label: 'Haftalık Raporlar', desc: 'Haftalık finansal özet raporu' },
                      { key: 'investmentUpdates', label: 'Yatırım Güncellemeleri', desc: 'Portföy değişikliklerini takip et' },
                      { key: 'aiRecommendations', label: 'AI Önerileri', desc: 'Yapay zeka destekli finansal öneriler' },
                      { key: 'securityAlerts', label: 'Güvenlik Uyarıları', desc: 'Şüpheli aktivite bildirimleri' }
                    ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{item.label}</p>
                          <p className="text-sm text-gray-600">{item.desc}</p>
                        </div>
                        <button
                          onClick={() => setNotifications({ ...notifications, [item.key]: !notifications[item.key as keyof typeof notifications] })}
                          className={`relative w-14 h-8 rounded-full transition-all ${
                            notifications[item.key as keyof typeof notifications] ? 'bg-[#9bff23]' : 'bg-gray-300'
                          }`}
                        >
                          <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                            notifications[item.key as keyof typeof notifications] ? 'translate-x-6' : 'translate-x-0'
                          }`}></div>
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-gray-200 flex justify-end">
                    <button 
                      onClick={handleSaveNotifications}
                      className="px-6 py-3 bg-[#9bff23] text-black rounded-xl font-semibold hover:bg-[#8ae620] transition-all flex items-center space-x-2"
                    >
                      <Save className="w-5 h-5" />
                      <span>Bildirimleri Kaydet</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Preferences Tab */}
              {activeTab === 'preferences' && (
                <div className="space-y-6">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Tercihler</h2>
                    <p className="text-gray-600 mt-1">Uygulama tercihlerinizi özelleştirin</p>
                  </div>

                  <div className="space-y-6">
                    {/* Language */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <div className="flex items-center space-x-2">
                          <Globe className="w-4 h-4" />
                          <span>Dil</span>
                        </div>
                      </label>
                      <select
                        value={preferences.language}
                        onChange={(e) => setPreferences({ ...preferences, language: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#9bff23] focus:outline-none transition-all"
                      >
                        <option value="tr">Türkçe</option>
                        <option value="en">English</option>
                        <option value="de">Deutsch</option>
                      </select>
                    </div>

                    {/* Currency */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Ana Para Birimi
                      </label>
                      <select
                        value={preferences.currency}
                        onChange={(e) => setPreferences({ ...preferences, currency: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#9bff23] focus:outline-none transition-all"
                      >
                        <option value="TRY">TRY (₺)</option>
                        <option value="USD">USD ($)</option>
                        <option value="EUR">EUR (€)</option>
                        <option value="GBP">GBP (£)</option>
                        <option value="MKD">MKD (ден)</option>
                      </select>
                    </div>

                    {/* Date Format */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Tarih Formatı
                      </label>
                      <select
                        value={preferences.dateFormat}
                        onChange={(e) => setPreferences({ ...preferences, dateFormat: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#9bff23] focus:outline-none transition-all"
                      >
                        <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                        <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                        <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-200 flex justify-end">
                    <button 
                      onClick={handleSavePreferences}
                      className="px-6 py-3 bg-[#9bff23] text-black rounded-xl font-semibold hover:bg-[#8ae620] transition-all flex items-center space-x-2"
                    >
                      <Save className="w-5 h-5" />
                      <span>Tercihleri Kaydet</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Subscription Tab */}
              {activeTab === 'subscription' && (
                <div className="space-y-6">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Abonelik Yönetimi</h2>
                    <p className="text-gray-600 mt-1">Planınızı yönetin ve faturalandırma bilgilerinizi görüntüleyin</p>
                  </div>

                  {/* Current Plan Badge */}
                  <div className="bg-gradient-to-r from-[#9bff23] to-green-400 rounded-2xl p-6 text-black">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <Crown className="w-6 h-6" />
                          <h3 className="text-2xl font-bold">Premium Plan</h3>
                        </div>
                        <p className="text-sm opacity-80">Aktif abonelik - Sonraki yenileme: 15 Ocak 2025</p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold">₺{billingCycle === 'monthly' ? '199' : '159'}</p>
                        <p className="text-sm opacity-80">/ ay</p>
                      </div>
                    </div>
                  </div>

                  {/* Billing Cycle Toggle */}
                  <div className="flex items-center justify-center space-x-4 p-2 bg-gray-100 rounded-xl w-fit mx-auto">
                    <button
                      onClick={() => setBillingCycle('monthly')}
                      className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                        billingCycle === 'monthly'
                          ? 'bg-black text-white'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Aylık
                    </button>
                    <button
                      onClick={() => setBillingCycle('yearly')}
                      className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                        billingCycle === 'yearly'
                          ? 'bg-black text-white'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Yıllık {billingCycle === 'yearly' ? (
                        <span className="text-[#9bff23] ml-1">%20 İndirim</span>
                      ) : (
                        <span className="text-green-600 ml-1">%20 İndirim</span>
                      )}
                    </button>
                  </div>

                  {/* Plans Grid */}
                  <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* Free Plan */}
                    <div className={`rounded-2xl border-2 p-6 transition-all ${
                      currentPlan === 'free'
                        ? 'border-[#9bff23] bg-[#9bff23]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      {currentPlan === 'free' && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                          <span className="px-4 py-1 bg-[#9bff23] text-black rounded-full text-xs font-bold">
                            AKTİF PLAN
                          </span>
                        </div>
                      )}
                      
                      <div className="mb-6">
                        <div className="flex items-center space-x-2 mb-2">
                          <Zap className="w-5 h-5 text-gray-600" />
                          <h3 className="text-xl font-bold text-gray-900">Ücretsiz</h3>
                        </div>
                        <div className="flex items-baseline space-x-1">
                          <span className="text-4xl font-bold text-gray-900">₺0</span>
                          <span className="text-gray-600">/ ay</span>
                        </div>
                      </div>

                      <ul className="space-y-3 mb-6">
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">Temel işlem takibi</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">2 banka hesabı</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">Basit raporlar</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <X className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-400">AI danışman</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <X className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-400">Yatırım takibi</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <X className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-400">Öncelikli destek</span>
                        </li>
                      </ul>

                      <button
                        onClick={() => {
                          setCurrentPlan('free');
                          setSaveMessage('Plan başarıyla değiştirildi!');
                          setTimeout(() => setSaveMessage(null), 3000);
                        }}
                        disabled={currentPlan === 'free'}
                        className={`w-full py-3 rounded-xl font-semibold transition-all ${
                          currentPlan === 'free'
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-gray-900 text-white hover:bg-gray-800'
                        }`}
                      >
                        {currentPlan === 'free' ? 'Mevcut Plan' : 'Düşür'}
                      </button>
                    </div>

                    {/* Premium Plan */}
                    <div className={`rounded-2xl border-2 p-6 transition-all relative ${
                      currentPlan === 'premium'
                        ? 'border-[#9bff23] bg-[#9bff23]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      {currentPlan === 'premium' && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                          <span className="px-4 py-1 bg-[#9bff23] text-black rounded-full text-xs font-bold">
                            AKTİF PLAN
                          </span>
                        </div>
                      )}
                      
                      <div className="mb-6">
                        <div className="flex items-center space-x-2 mb-2">
                          <Star className="w-5 h-5 text-yellow-500" />
                          <h3 className="text-xl font-bold text-gray-900">Premium</h3>
                        </div>
                        <div className="flex items-baseline space-x-1">
                          <span className="text-4xl font-bold text-gray-900">
                            ₺{billingCycle === 'monthly' ? '199' : '159'}
                          </span>
                          <span className="text-gray-600">/ ay</span>
                        </div>
                        {billingCycle === 'yearly' && (
                          <p className="text-xs text-green-600 mt-1">Yıllık ₺1,908 (₺2,388 yerine)</p>
                        )}
                      </div>

                      <ul className="space-y-3 mb-6">
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">Sınırsız hesap</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">Gelişmiş raporlar</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">AI finansal danışman</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">Yatırım portföy takibi</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">Fatura yönetimi</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">Öncelikli destek</span>
                        </li>
                      </ul>

                      <button
                        onClick={() => {
                          setCurrentPlan('premium');
                          setSaveMessage('Plan başarıyla değiştirildi!');
                          setTimeout(() => setSaveMessage(null), 3000);
                        }}
                        disabled={currentPlan === 'premium'}
                        className={`w-full py-3 rounded-xl font-semibold transition-all ${
                          currentPlan === 'premium'
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-[#9bff23] text-black hover:bg-[#8ae620]'
                        }`}
                      >
                        {currentPlan === 'premium' ? 'Mevcut Plan' : 'Yükselt'}
                      </button>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-gray-900 flex items-center space-x-2">
                        <CreditCardIcon className="w-5 h-5" />
                        <span>Kayıtlı Kartlarınız</span>
                      </h3>
                      <button
                        onClick={() => setShowAddCardModal(true)}
                        className="flex items-center space-x-2 px-4 py-2 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-all"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Yeni Kart</span>
                      </button>
                    </div>
                    
                    <div className="space-y-3">
                      {paymentCards.map((card) => (
                        <div key={card.id} className="relative p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-gray-300 transition-all">
                          {card.isDefault && (
                            <div className="absolute top-3 right-12">
                              <span className="px-2 py-1 bg-[#9bff23] text-black rounded text-xs font-bold">
                                VARSAYILAN
                              </span>
                            </div>
                          )}
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className={`w-14 h-10 bg-gradient-to-r ${getCardBrandColor(card.type)} rounded flex items-center justify-center`}>
                                <span className="text-white font-bold">{getCardBrandName(card.type)}</span>
                              </div>
                              <div>
                                <p className="font-semibold text-gray-900">•••• •••• •••• {card.last4}</p>
                                <p className="text-sm text-gray-500">{card.holderName} • Son kullanma: {card.expiry}</p>
                              </div>
                            </div>
                            
                            <div className="relative">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setShowCardMenu(showCardMenu === card.id ? null : card.id);
                                }}
                                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
                              >
                                <MoreVertical className="w-5 h-5" />
                              </button>
                              
                              {showCardMenu === card.id && (
                                <>
                                  <div
                                    className="fixed inset-0 z-10"
                                    onClick={() => setShowCardMenu(null)}
                                  />
                                  <div className="absolute right-0 top-10 bg-white border-2 border-gray-200 rounded-xl shadow-lg z-20 min-w-[180px] overflow-hidden">
                                    {!card.isDefault && (
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleSetDefaultCard(card.id);
                                        }}
                                        className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 transition-all flex items-center space-x-2"
                                      >
                                        <Star className="w-4 h-4" />
                                        <span>Varsayılan Yap</span>
                                      </button>
                                    )}
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (confirm('Bu kartı silmek istediğinizden emin misiniz?')) {
                                          handleDeleteCard(card.id);
                                        }
                                      }}
                                      className="w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 transition-all flex items-center space-x-2"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                      <span>Kartı Sil</span>
                                    </button>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {paymentCards.length === 0 && (
                        <div className="text-center py-8">
                          <CreditCardIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                          <p className="text-gray-600 mb-4">Henüz kayıtlı kartınız yok</p>
                          <button
                            onClick={() => setShowAddCardModal(true)}
                            className="px-6 py-3 bg-[#9bff23] text-black rounded-xl font-semibold hover:bg-[#8ae620] transition-all"
                          >
                            İlk Kartınızı Ekleyin
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Billing History */}
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center space-x-2">
                      <Download className="w-5 h-5" />
                      <span>Fatura Geçmişi</span>
                    </h3>
                    
                    <div className="space-y-3">
                      {[
                        { date: '15 Aralık 2024', amount: '₺199', status: 'Ödendi' },
                        { date: '15 Kasım 2024', amount: '₺199', status: 'Ödendi' },
                        { date: '15 Ekim 2024', amount: '₺199', status: 'Ödendi' },
                      ].map((invoice, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{invoice.date}</p>
                              <p className="text-sm text-gray-500">Premium Plan - {invoice.status}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <span className="font-semibold text-gray-900">{invoice.amount}</span>
                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-all">
                              <Download className="w-5 h-5 text-gray-600" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Cancel Subscription */}
                  <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                    <h3 className="font-bold text-red-900 mb-2 flex items-center space-x-2">
                      <AlertCircle className="w-5 h-5" />
                      <span>Aboneliği İptal Et</span>
                    </h3>
                    <p className="text-sm text-red-700 mb-4">
                      Aboneliğinizi iptal ederseniz, mevcut dönem sonuna kadar premium özelliklere erişiminiz devam edecektir. 
                      Sonrasında otomatik olarak ücretsiz plana geçiş yapılacaktır.
                    </p>
                    <button className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-all">
                      Aboneliği İptal Et
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}