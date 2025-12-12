import { ArrowRight, Sparkles, Shield, TrendingUp, Zap, Globe, Camera, Repeat, Wallet, BarChart3, Brain, Check, Play, Star, Users, CreditCard, PiggyBank } from 'lucide-react';
import { useState } from 'react';
import finpraLogo from 'figma:asset/819424c8818257754201176b85955e37baa6bd5c.png';

interface LandingPageProps {
  onLogin: () => void;
  onRegister: () => void;
  onDemo: () => void;
}

export default function LandingPage({ onLogin, onRegister, onDemo }: LandingPageProps) {
  const [email, setEmail] = useState('');
  const [pricingPeriod, setPricingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const features = [
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Gelir & Gider Takibi',
      description: 'Tüm finansal işlemlerinizi tek bir yerden yönetin. Kategorilere göre analiz edin.',
      color: 'from-gray-900 to-black'
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: 'AI Finansal Danışman',
      description: 'Yapay zeka destekli asistanınız, harcamalarınızı analiz eder ve öneriler sunar.',
      color: 'from-[#9bff23] to-green-500'
    },
    {
      icon: <Wallet className="w-6 h-6" />,
      title: 'Akıllı Yatırım Önerileri',
      description: 'Atıl kalan fonlarınız için AI destekli en uygun yatırım önerilerini alın.',
      color: 'from-gray-700 to-gray-900'
    },
    {
      icon: <Repeat className="w-6 h-6" />,
      title: 'Abonelik Takibi',
      description: 'Tüm aboneliklerinizi tek yerden yönetin, gereksiz ödemeleri tespit edin.',
      color: 'from-[#9bff23] to-emerald-500'
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: 'Otomatik İşlemler',
      description: 'Tekrarlayan ödemelerinizi otomatikleştirin, hiçbir şeyi kaçırmayın.',
      color: 'from-black to-gray-800'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Yatırım Portföyü',
      description: 'Kripto, hisse ve fonlarınızı anlık fiyatlarla takip edin.',
      color: 'from-[#9bff23] to-lime-500'
    }
  ];

  const stats = [
    { label: 'Aktif Kullanıcı', value: '50K+', icon: <Users className="w-5 h-5" /> },
    { label: 'İşlem Takibi', value: '2M+', icon: <BarChart3 className="w-5 h-5" /> },
    { label: 'Para Birimi', value: '5', icon: <Globe className="w-5 h-5" /> },
    { label: 'Kullanıcı Memnuniyeti', value: '%98', icon: <Star className="w-5 h-5" /> }
  ];

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Email submitted:', email);
    setEmail('');
    alert('Teşekkürler! Yakında sizinle iletişime geçeceğiz.');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-lg border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img 
                src={finpraLogo} 
                alt="Finpra Logo" 
                className="h-12" 
                style={{ mixBlendMode: 'multiply' }}
              />
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-gray-900 transition">Özellikler</a>
              <a href="#demo" className="text-gray-600 hover:text-gray-900 transition">Demo</a>
              <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition">Fiyatlandırma</a>
              <button 
                onClick={onLogin}
                className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
              >
                Giriş Yap
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#9bff23]/20 rounded-full border border-[#9bff23]/30">
                <Sparkles className="w-4 h-4 text-black" />
                <span className="text-sm font-medium text-gray-700">AI Destekli Finansal Asistan</span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Finansal Özgürlüğünüzü
                <span className="block mt-2 bg-gradient-to-r from-black to-[#9bff23] bg-clip-text text-transparent">
                  Keşfedin
                </span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                Finpra ile tüm gelir, gider ve yatırımlarınızı tek bir platformda yönetin. 
                AI destekli analizler ile finansal hedeflerinize ulaşın.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={onRegister}
                  className="group px-8 py-4 bg-gradient-to-r from-black to-gray-800 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-[#9bff23]/50 transition-all flex items-center justify-center space-x-2"
                >
                  <span>Ücretsiz Başla</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button 
                  onClick={onDemo}
                  className="group px-8 py-4 bg-gradient-to-r from-black to-gray-800 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-[#9bff23]/50 transition-all flex items-center space-x-2"
                >
                  <span>Ücretsiz Demo</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Content - Dashboard Preview */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#FB0000]/20 to-[#9bff23]/20 blur-3xl"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-200 p-6">
                {/* Mini Dashboard Preview */}
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                    <div>
                      <p className="text-sm text-gray-500">Toplam Bakiye</p>
                      <p className="text-3xl font-bold text-gray-900">₺124,850.50</p>
                    </div>
                    <div className="flex items-center space-x-2 px-3 py-1 bg-green-100 rounded-lg">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-semibold text-green-700">+12.5%</span>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                          <TrendingUp className="w-4 h-4 text-white" />
                        </div>
                        <p className="text-xs text-gray-600">Gelir</p>
                      </div>
                      <p className="text-xl font-bold text-gray-900">₺45,200</p>
                    </div>

                    <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-4 border border-red-200">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                          <CreditCard className="w-4 h-4 text-white" />
                        </div>
                        <p className="text-xs text-gray-600">Gider</p>
                      </div>
                      <p className="text-xl font-bold text-gray-900">₺28,650</p>
                    </div>

                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                          <BarChart3 className="w-4 h-4 text-white" />
                        </div>
                        <p className="text-xs text-gray-600">Yatırım</p>
                      </div>
                      <p className="text-xl font-bold text-gray-900">$1,250</p>
                    </div>

                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                          <PiggyBank className="w-4 h-4 text-white" />
                        </div>
                        <p className="text-xs text-gray-600">Birikim</p>
                      </div>
                      <p className="text-xl font-bold text-gray-900">₺82,400</p>
                    </div>
                  </div>

                  {/* AI Insight */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Brain className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-700 mb-1">AI Önerisi</p>
                        <p className="text-sm text-gray-600">Bu ay yemek harcamalarınız %15 arttı. Alternatif seçenekleri değerlendirin.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center mb-3">
                  <div className="w-12 h-12 bg-[#9bff23]/20 rounded-xl flex items-center justify-center text-[#9bff23]">
                    {stat.icon}
                  </div>
                </div>
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-black" />
              <span className="text-sm font-medium text-gray-700">Özellikler</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Finansal Yönetiminizi <br />
              <span className="bg-gradient-to-r from-black to-[#9bff23] bg-clip-text text-transparent">
                Bir Üst Seviyeye Taşıyın
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              İhtiyacınız olan her şey, güçlü ve kullanıcı dostu bir platformda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group relative bg-white rounded-2xl p-8 border border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all"
              >
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${feature.color} rounded-t-2xl`}></div>
                
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>

                <div className="mt-6 flex items-center space-x-2 text-black opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm font-semibold">Daha Fazla Bilgi</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-20 px-6 bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#9bff23]/20 rounded-full border border-[#9bff23]/30">
                <Play className="w-4 h-4 text-black" />
                <span className="text-sm font-medium text-gray-700">Canlı Demo</span>
              </div>

              <h2 className="text-4xl font-bold text-gray-900">
                Hemen Deneyin,
                <span className="block mt-2 bg-gradient-to-r from-black to-[#9bff23] bg-clip-text text-transparent">
                  Farkı Görün
                </span>
              </h2>

              <p className="text-lg text-gray-600">
                Finpra'nın gücünü şimdi keşfedin. Kredi kartı gerekmez, anında erişim.
              </p>

              <div className="space-y-4">
                {[
                  'Kolay kurulum - 2 dakikada başlayın',
                  'AI destekli otomatik kategorizasyon',
                  'Gerçek zamanlı raporlar ve analizler',
                  'Mobil ve web erişimi'
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-[#9bff23] rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-black" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={onDemo}
                className="group px-8 py-4 bg-gradient-to-r from-black to-gray-800 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-[#9bff23]/50 transition-all flex items-center space-x-2"
              >
                <span>Ücretsiz Demo</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#9bff23]/20 to-[#FB0000]/20 blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-black to-gray-900 rounded-2xl shadow-2xl p-8 border border-gray-800">
                <div className="flex items-center space-x-2 mb-6">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>

                <div className="space-y-4">
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-gray-400 text-sm">AI Analiz Çalışıyor...</span>
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-[#9bff23] rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-[#9bff23] rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 bg-[#9bff23] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                    </div>
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#FB0000] to-[#9bff23] rounded-full animate-pulse" style={{ width: '65%' }}></div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-lg p-4 border border-purple-500/30">
                    <p className="text-white text-sm font-semibold mb-2">💡 Akıllı Öneri</p>
                    <p className="text-gray-300 text-sm">Bu ay %23 tasarruf edebilirsiniz. Detaylar için tıklayın.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-800 rounded-lg p-3">
                      <p className="text-gray-400 text-xs mb-1">Gelir</p>
                      <p className="text-[#9bff23] font-bold">+₺15,200</p>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-3">
                      <p className="text-gray-400 text-xs mb-1">Gider</p>
                      <p className="text-[#FB0000] font-bold">-₺8,450</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#9bff23]/20 rounded-full border border-[#9bff23]/30 mb-6">
              <Star className="w-4 h-4 text-black" />
              <span className="text-sm font-medium text-gray-700">Fiyatlandırma</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Size Uygun Planı
              <span className="block mt-2 bg-gradient-to-r from-black to-[#9bff23] bg-clip-text text-transparent">
                Seçin
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              Her büyüklükteki kullanıcı için esnek ve şeffaf fiyatlandırma
            </p>

            {/* Period Toggle */}
            <div className="inline-flex items-center bg-gray-100 rounded-full p-1">
              <button
                onClick={() => setPricingPeriod('monthly')}
                className={`px-6 py-2 rounded-full transition-all ${
                  pricingPeriod === 'monthly'
                    ? 'bg-black text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Aylık
              </button>
              <button
                onClick={() => setPricingPeriod('yearly')}
                className={`px-6 py-2 rounded-full transition-all ${
                  pricingPeriod === 'yearly'
                    ? 'bg-black text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Yıllık
                <span className="ml-2 text-xs bg-[#9bff23] text-black px-2 py-1 rounded-full">
                  %20 İndirim
                </span>
              </button>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
            {/* Free Plan */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 hover:border-gray-300 transition-all">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Başlangıç</h3>
                <p className="text-gray-600 text-sm">Bireysel kullanıcılar için</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold text-gray-900">₺0</span>
                  <span className="text-gray-600 ml-2">/ay</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">Sonsuza kadar ücretsiz</p>
              </div>

              <button 
                onClick={onRegister}
                className="w-full px-6 py-3 bg-gray-100 text-gray-900 rounded-xl font-semibold hover:bg-gray-200 transition-all mb-8"
              >
                Başla
              </button>

              <div className="space-y-4">
                <p className="text-sm font-semibold text-gray-900 mb-4">Özellikler:</p>
                {[
                  'Temel gelir/gider takibi',
                  '5 para birimi desteği (TL, USD, EUR, GBP, MKD)',
                  'Manuel işlem girişi',
                  'Basit raporlar',
                  'Mobil erişim'
                ].map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pro Plan - Popular */}
            <div className="bg-gradient-to-br from-black to-gray-900 rounded-2xl border-2 border-[#9bff23] p-8 relative shadow-2xl shadow-[#9bff23]/20 transform scale-105">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-[#9bff23] text-black px-4 py-1 rounded-full text-sm font-semibold">
                  En Popüler
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Pro</h3>
                <p className="text-gray-300 text-sm">Profesyoneller için</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold text-white">
                    ₺{pricingPeriod === 'monthly' ? '199' : '159'}
                  </span>
                  <span className="text-gray-300 ml-2">/ay</span>
                </div>
                {pricingPeriod === 'yearly' && (
                  <p className="text-sm text-[#9bff23] mt-2">Yıllık ₺1,908 (₺2,388 yerine)</p>
                )}
              </div>

              <button 
                onClick={onRegister}
                className="w-full px-6 py-3 bg-[#9bff23] text-black rounded-xl font-semibold hover:bg-[#8ae620] transition-all mb-8"
              >
                Hemen Başla
              </button>

              <div className="space-y-4">
                <p className="text-sm font-semibold text-white mb-4">Tüm Başlangıç özellikleri + </p>
                {[
                  'AI finansal danışman',
                  'Otomatik işlem tekrarı',
                  'Yatırım portföyü takibi',
                  'Gelişmiş raporlar & analizler',
                  'Öncelikli destek'
                ].map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-[#9bff23] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Feature Comparison */}
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden max-w-4xl mx-auto">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <h3 className="font-bold text-gray-900">Detaylı Karşılaştırma</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Özellikler</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Başlangıç</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900 bg-[#9bff23]/10">Pro</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Gelir/Gider Takibi', free: true, pro: true },
                    { name: 'AI Danışman', free: false, pro: true },
                    { name: 'Yatırım Takibi', free: false, pro: true },
                    { name: 'Otomatik İşlemler', free: false, pro: true },
                    { name: 'Kullanıcı Sayısı', free: '1', pro: '1' },
                    { name: 'Destek', free: 'Email', pro: 'Öncelikli' }
                  ].map((row, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">{row.name}</td>
                      <td className="px-6 py-4 text-center">
                        {typeof row.free === 'boolean' ? (
                          row.free ? (
                            <Check className="w-5 h-5 text-gray-400 mx-auto" />
                          ) : (
                            <span className="text-gray-300">—</span>
                          )
                        ) : (
                          <span className="text-sm text-gray-600">{row.free}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center bg-[#9bff23]/5">
                        {typeof row.pro === 'boolean' ? (
                          row.pro ? (
                            <Check className="w-5 h-5 text-[#9bff23] mx-auto" />
                          ) : (
                            <span className="text-gray-300">—</span>
                          )
                        ) : (
                          <span className="text-sm text-gray-900 font-semibold">{row.pro}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-black to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Finansal Geleceğinizi <br />
            Bugün Şekillendirin
          </h2>
          <p className="text-xl text-white/90 mb-8">
            50,000+ kullanıcı Finpra ile finansal hedeflerine ulaştı. Sıra sizde!
          </p>

          <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email adresiniz"
              required
              className="flex-1 px-6 py-4 rounded-xl border-2 border-white/20 bg-white/10 backdrop-blur text-white placeholder-white/60 focus:outline-none focus:border-white/40"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-[#9bff23] text-black rounded-xl font-semibold hover:bg-[#8ae620] transition-all flex items-center justify-center space-x-2"
            >
              <span>Başla</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <p className="text-white/70 text-sm mt-4">
            Ücretsiz deneme. Kredi kartı gerekmez.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="mb-4 bg-white p-3 rounded-lg inline-block">
                <img 
                  src={finpraLogo} 
                  alt="Finpra Logo" 
                  className="h-12" 
                />
              </div>
              <p className="text-gray-400 text-sm">
                AI destekli finansal yönetim platformu
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Ürün</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Özellikler</a></li>
                <li><a href="#" className="hover:text-white transition">Fiyatlandırma</a></li>
                <li><a href="#" className="hover:text-white transition">Demo</a></li>
                <li><a href="#" className="hover:text-white transition">API</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Şirket</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Hakkımızda</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Kariyer</a></li>
                <li><a href="#" className="hover:text-white transition">İletişim</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Yasal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Gizlilik</a></li>
                <li><a href="#" className="hover:text-white transition">Kullanım Şartları</a></li>
                <li><a href="#" className="hover:text-white transition">Güvenlik</a></li>
                <li><a href="#" className="hover:text-white transition">KVKK</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-400 text-sm">© 2024 Finpra. Tüm hakları saklıdır.</p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}