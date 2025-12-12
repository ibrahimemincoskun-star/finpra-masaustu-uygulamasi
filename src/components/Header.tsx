import { Search, Bell, Building2 } from 'lucide-react';
import type { UserProfile } from '../App';

type HeaderProps = {
  onRefresh: () => void;
  userProfile: UserProfile;
};

export default function Header({ onRefresh, userProfile }: HeaderProps) {
  const handleConnectAccount = () => {
    alert('Albaraka entegrasyonu yakında eklenecek!');
  };

  // Get current time greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Günaydın';
    if (hour < 18) return 'İyi günler';
    return 'İyi akşamlar';
  };

  const userName = userProfile?.firstName || 'Kullanıcı';

  const userInitials = userName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <header className="flex justify-between items-center mb-10">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{getGreeting()}, {userName}</h1>
        <p className="text-sm text-gray-500">Kapsamlı dashboard görünümü</p>
      </div>

      <div className="flex items-center space-x-4">
        <button
          onClick={handleConnectAccount}
          className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700 transition shadow-md flex items-center"
        >
          <Building2 className="w-4 h-4 mr-2" />
          Hesap Bağla
        </button>

        <button className="text-gray-500 hover:text-indigo-600">
          <Search className="w-5 h-5" />
        </button>
        <button className="text-gray-500 hover:text-indigo-600">
          <Bell className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 bg-white p-2 rounded-full border cursor-pointer">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-semibold text-gray-800">{userName}</p>
            <p className="text-xs text-gray-500 truncate">{userProfile.email || 'user@email.com'}</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-[#9bff23] to-green-500 rounded-full flex items-center justify-center">
            <span className="text-sm font-bold text-black">{userInitials}</span>
          </div>
        </div>
      </div>
    </header>
  );
}