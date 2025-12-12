import { useState } from 'react';
import { LogIn, UserPlus, Mail, Lock, User, Eye, EyeOff, TrendingUp, PieChart, Wallet, CheckCircle, ArrowLeft } from 'lucide-react';
import logoImage from 'figma:asset/819424c8818257754201176b85955e37baa6bd5c.png';
import { supabase } from '../utils/supabase/client';
import { signup } from '../utils/api';

type AuthPageProps = {
  onAuthSuccess: () => void;
  onBackToLanding?: () => void;
};

export default function AuthPage({ onAuthSuccess, onBackToLanding }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Login form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Register form
  const [registerFirstName, setRegisterFirstName] = useState('');
  const [registerLastName, setRegisterLastName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setIsLoading(true);

    try {
      // Use Supabase client-side authentication
      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: loginPassword,
      });

      if (error) {
        console.error('Login error:', error);
        setMessage(error.message || 'Giriş başarısız. Lütfen bilgilerinizi kontrol edin.');
        setMessageType('error');
        setIsLoading(false);
        return;
      }

      if (data.session) {
        setMessage('Giriş başarılı!');
        setMessageType('success');
        setTimeout(() => {
          onAuthSuccess();
        }, 1000);
      }
    } catch (error) {
      console.error('Login exception:', error);
      setMessage('Sunucuya bağlanılamadı. Lütfen daha sonra tekrar deneyin.');
      setMessageType('error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    if (!agreeTerms) {
      setMessage('Devam etmek için kullanım koşullarını kabul etmelisiniz.');
      setMessageType('error');
      return;
    }

    if (registerPassword.length < 6) {
      setMessage('Şifre en az 6 karakter olmalıdır.');
      setMessageType('error');
      return;
    }

    setIsLoading(true);

    try {
      const name = `${registerFirstName} ${registerLastName}`;
      
      // Call backend signup endpoint to create user
      await signup(registerEmail, registerPassword, name);

      // Then sign in with Supabase
      const { data, error } = await supabase.auth.signInWithPassword({
        email: registerEmail,
        password: registerPassword,
      });

      if (error) {
        console.error('Auto-login error after signup:', error);
        setMessage('Kayıt başarılı! Lütfen giriş yapın.');
        setMessageType('success');
        setTimeout(() => {
          setIsLogin(true);
        }, 2000);
        setIsLoading(false);
        return;
      }

      if (data.session) {
        localStorage.setItem('userName', name);
        setMessage('Kayıt başarılı! Yönlendiriliyorsunuz...');
        setMessageType('success');
        setTimeout(() => {
          onAuthSuccess();
        }, 1500);
      }
    } catch (error: any) {
      console.error('Register error:', error);
      setMessage(error.message || 'Kayıt başarısız. Lütfen tekrar deneyin.');
      setMessageType('error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = () => {
    // Demo mode - skip auth
    localStorage.setItem('authToken', 'demo-token');
    onAuthSuccess();
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      {/* Back to Landing Button */}
      {onBackToLanding && (
        <button
          onClick={onBackToLanding}
          className="fixed top-6 left-6 flex items-center space-x-2 px-4 py-2 bg-white text-gray-700 rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm z-50"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="font-medium">Ana Sayfa</span>
        </button>
      )}

      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
        <div className="grid lg:grid-cols-2">
          {/* Left Side - Marketing Content */}
          <div className="bg-gradient-to-br from-gray-50 via-white to-gray-100 p-12 lg:p-16 flex flex-col justify-center border-r border-gray-200">
            <div className="mb-8">
              <img src={logoImage} alt="Finpra Logo" className="h-12" />
            </div>

            {isLogin ? (
              <>
                <h2 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight text-gray-900">
                  Finansal özgürlüğünüze geri dönün
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Finpra ile gelir ve giderlerinizi kolayca takip edin, finansal hedeflerinize ulaşın.
                </p>
              </>
            ) : (
              <>
                <h2 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight text-gray-900">
                  Finansal hayatınızı kontrol altına alın
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  %85 kullanıcı Finpra ile gereksiz harcamalarını tespit ederek ayda ortalama ₺2,500 tasarruf ediyor!
                </p>
              </>
            )}

            <div className="mb-8 text-sm text-black font-semibold uppercase tracking-wider">
              Finpra ile yapabilecekleriniz:
            </div>

            <ul className="space-y-4 mb-12">
              <li className="flex items-start group">
                <CheckCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-0.5 text-[#9bff23]" />
                <span className="text-lg text-gray-700 group-hover:text-gray-900 transition">Harcamalarınızı otomatik kategorize edin</span>
              </li>
              <li className="flex items-start group">
                <CheckCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-0.5 text-[#9bff23]" />
                <span className="text-lg text-gray-700 group-hover:text-gray-900 transition">Akıllı bütçe önerileri alın</span>
              </li>
              <li className="flex items-start group">
                <CheckCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-0.5 text-[#9bff23]" />
                <span className="text-lg text-gray-700 group-hover:text-gray-900 transition">Net değerinizi takip edin</span>
              </li>
              <li className="flex items-start group">
                <CheckCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-0.5 text-[#9bff23]" />
                <span className="text-lg text-gray-700 group-hover:text-gray-900 transition">AI destekli finansal danışmanlık</span>
              </li>
            </ul>

            {/* Illustration Area */}
            <div className="mt-auto">
              <div className="flex items-center space-x-8 text-gray-300">
                <TrendingUp className="w-16 h-16 opacity-50" />
                <PieChart className="w-20 h-20 opacity-50" />
                <Wallet className="w-16 h-16 opacity-50" />
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="p-12 lg:p-16 flex flex-col justify-center bg-white">
            {!isLogin ? (
              /* Register Form */
              <>
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-black mb-2">
                    Finpra Hesabınızı Oluşturun
                  </h3>
                  <p className="text-[#D2D2D2]">
                    Bu hesap Finpra ve diğer tüm Finpra ürünleri için geçerli olacaktır.
                  </p>
                </div>

                <form onSubmit={handleRegister} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Ad*
                    </label>
                    <input
                      type="text"
                      value={registerFirstName}
                      onChange={(e) => setRegisterFirstName(e.target.value)}
                      required
                      placeholder="Adınız"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black transition bg-white text-black placeholder-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Soyad*
                    </label>
                    <input
                      type="text"
                      value={registerLastName}
                      onChange={(e) => setRegisterLastName(e.target.value)}
                      required
                      placeholder="Soyadınız"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black transition bg-white text-black placeholder-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      E-posta Adresi*
                    </label>
                    <input
                      type="email"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      required
                      placeholder="ornek@email.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black transition bg-white text-black placeholder-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Şifre*
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={registerPassword}
                        onChange={(e) => setRegisterPassword(e.target.value)}
                        required
                        placeholder="En az 6 karakter"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black transition bg-white text-black placeholder-gray-400 pr-12"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-black"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start pt-2">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="mt-1 rounded text-black focus:ring-black bg-white border-gray-300"
                    />
                    <label htmlFor="terms" className="ml-3 text-sm text-gray-600">
                      <a href="#" className="text-black hover:text-gray-700 transition underline">
                        Finpra Kullanım Koşulları
                      </a>
                      ,{' '}
                      <a href="#" className="text-black hover:text-gray-700 transition underline">
                        Finpra Hesap Kullanım Koşulları
                      </a>{' '}
                      ve{' '}
                      <a href="#" className="text-black hover:text-gray-700 transition underline">
                        Gizlilik Politikası
                      </a>
                      &apos;nı kabul ediyorum.
                    </label>
                  </div>

                  {message && (
                    <div
                      className={`p-3 rounded-lg text-sm ${
                        messageType === 'success'
                          ? 'bg-[#9bff23]/10 text-[#9bff23] border border-[#9bff23]/30'
                          : 'bg-black/5 text-black border border-black/20'
                      }`}
                    >
                      {message}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-black text-white py-4 rounded-full font-bold hover:bg-gray-800 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                  >
                    {isLoading ? 'Hesap oluşturuluyor...' : 'Başlayın'}
                  </button>

                  <div className="text-center text-sm text-gray-600 pt-2">
                    Zaten bir Finpra hesabınız var mı?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setIsLogin(true);
                        setMessage('');
                      }}
                      className="text-black hover:text-gray-700 font-semibold transition underline"
                    >
                      Giriş Yapın
                    </button>
                  </div>
                </form>
              </>
            ) : (
              /* Login Form */
              <>
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-black mb-2">
                    Hesabınıza Giriş Yapın
                  </h3>
                  <p className="text-[#D2D2D2]">
                    Finpra hesabınızla devam edin
                  </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      E-posta Adresi
                    </label>
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      required
                      placeholder="ornek@email.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black transition bg-white text-black placeholder-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Şifre
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        required
                        placeholder="••••••••"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black transition bg-white text-black placeholder-gray-400 pr-12"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-black"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded text-black bg-white border-gray-300 mr-2" />
                      <span className="text-gray-600">Beni hatırla</span>
                    </label>
                    <a href="#" className="text-black hover:text-gray-700 font-medium transition underline">
                      Şifremi unuttum
                    </a>
                  </div>

                  {message && (
                    <div
                      className={`p-3 rounded-lg text-sm ${
                        messageType === 'success'
                          ? 'bg-[#9bff23]/10 text-[#9bff23] border border-[#9bff23]/30'
                          : 'bg-black/5 text-black border border-black/20'
                      }`}
                    >
                      {message}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-black text-white py-4 rounded-full font-bold hover:bg-gray-800 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                  >
                    {isLoading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
                  </button>

                  <div className="text-center text-sm text-gray-600 pt-2">
                    Hesabınız yok mu?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setIsLogin(false);
                        setMessage('');
                      }}
                      className="text-black hover:text-gray-700 font-semibold transition underline"
                    >
                      Kayıt Olun
                    </button>
                  </div>
                </form>

                {/* Demo Login */}
                <div className="mt-6">
                  <div className="relative mb-4">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-white text-gray-500">veya</span>
                    </div>
                  </div>

                  <button
                    onClick={handleDemoLogin}
                    className="w-full bg-gray-100 text-black py-3 rounded-full font-semibold hover:bg-gray-200 transition border border-gray-300"
                  >
                    Demo Hesap ile Devam Et
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}