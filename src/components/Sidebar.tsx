import { LayoutGrid, Repeat, Wallet as WalletIcon, TrendingUp, Search, MessageSquare, CreditCard, LineChart, Settings as SettingsIcon, BarChart3, Target } from 'lucide-react';
import type { PageType, UserProfile } from '../App';
import finpraLogo from 'figma:asset/819424c8818257754201176b85955e37baa6bd5c.png';

type SidebarProps = {
  currentPage: PageType;
  onPageChange: (page: PageType) => void;
  onLogout: () => void;
  userProfile: UserProfile;
};

type NavItem = {
  id: PageType;
  label: string;
  icon: React.ReactNode;
};

export default function Sidebar({ currentPage, onPageChange, onLogout, userProfile }: SidebarProps) {
  const userName = userProfile.firstName && userProfile.lastName 
    ? `${userProfile.firstName} ${userProfile.lastName}` 
    : userProfile.firstName || 'Kullanıcı';
  
  const userInitials = userName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutGrid className="w-5 h-5" /> },
    { id: 'accounts', label: 'Hesaplar', icon: <CreditCard className="w-5 h-5" /> },
    { id: 'reports', label: 'Raporlar', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'recurring', label: 'Tekrarlananlar', icon: <Repeat className="w-5 h-5" /> },
    { id: 'goals', label: 'Hedefler', icon: <Target className="w-5 h-5" /> },
    { id: 'planning', label: 'Harcamalar', icon: <WalletIcon className="w-5 h-5" /> },
    { id: 'networth', label: 'Net Değer', icon: <TrendingUp className="w-5 h-5" /> },
    { id: 'investments', label: 'Marketler', icon: <LineChart className="w-5 h-5" /> },
    { id: 'budget', label: 'İşlemler', icon: <Search className="w-5 h-5" /> },
  ];

  return (
    <aside className="bg-white border-r border-gray-200 flex flex-col px-4 py-6 h-screen sticky top-0 overflow-y-auto">
      {/* Logo */}
      <div className="mb-8 px-3">
        <img src={finpraLogo} alt="FINPRA" className="h-12" />
      </div>

      {/* Navigation */}
      <nav className="space-y-1 flex-grow">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onPageChange(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
              currentPage === item.id
                ? 'bg-red-50 text-red-600 font-semibold'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            {item.icon}
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="pt-6 border-t border-gray-200 space-y-3 flex-shrink-0">
        {/* Chat and Settings */}
        <button 
          onClick={() => onPageChange('ai-chat')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
            currentPage === 'ai-chat'
              ? 'bg-red-50 text-red-600 font-semibold'
              : 'text-gray-700 hover:bg-gray-50'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
          <span className="text-sm">Sohbet</span>
        </button>

        <button 
          onClick={() => onPageChange('settings')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
            currentPage === 'settings'
              ? 'bg-red-50 text-red-600 font-semibold'
              : 'text-gray-700 hover:bg-gray-50'
          }`}
        >
          <SettingsIcon className="w-5 h-5" />
          <span className="text-sm">Ayarlar</span>
        </button>

        {/* User Info - En aşağıda */}
        <button 
          onClick={() => onPageChange('settings')}
          className="w-full px-3 pt-4 pb-2 border-t border-gray-200 hover:bg-gray-50 rounded-xl transition-all"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
              {userInitials}
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold text-gray-900">{userName}</p>
              <p className="text-xs text-gray-500">Premium Üye</p>
            </div>
          </div>
        </button>

        <button
          onClick={onLogout}
          className="w-full text-center text-sm text-gray-500 hover:text-red-600 transition py-2"
        >
          Çıkış Yap
        </button>
      </div>
    </aside>
  );
}