import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Accounts from './components/Accounts';
import Reports from './components/Reports';
import RecurringTransactions from './components/RecurringTransactions';
import Goals from './components/Goals';
import Planning from './components/Planning';
import NetWorth from './components/NetWorth';
import Budget from './components/Budget';
import Investments from './components/Investments';
import AIChat from './components/AIChat';
import AuthPage from './components/AuthPage';
import OnboardingGoals from './components/OnboardingGoals';
import LandingPage from './components/LandingPage';
import Settings from './components/Settings';
import { supabase, getSession } from './utils/supabase/client';
import { getTransactions } from './utils/api';

export type Transaction = {
  _id: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  description?: string;
  date: string;
};

export type PageType = 'dashboard' | 'accounts' | 'reports' | 'recurring' | 'goals' | 'planning' | 'networth' | 'budget' | 'investments' | 'ai-chat' | 'settings' | 'landing';

export type UserProfile = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  birthDate: string;
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showLanding, setShowLanding] = useState(true);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [userProfile, setUserProfile] = useState<UserProfile>({
    firstName: 'Kullanıcı',
    lastName: '',
    email: '',
    phone: '',
    city: '',
    birthDate: ''
  });

  useEffect(() => {
    // Check if user has an active Supabase session
    checkAuth();
    // Load user profile from localStorage
    loadUserProfile();
  }, []);

  useEffect(() => {
    // Fetch transactions when dashboard is opened and user is authenticated
    if (currentPage === 'dashboard' && isAuthenticated && !showOnboarding) {
      fetchTransactions();
    }
  }, [currentPage, isAuthenticated, showOnboarding]);

  const checkAuth = async () => {
    const { session } = await getSession();
    
    if (session) {
      // User has active session
      setIsAuthenticated(true);
      setShowLanding(false);
      setShowOnboarding(false);
    } else {
      // Check for demo mode
      const demoToken = localStorage.getItem('authToken');
      if (demoToken?.startsWith('demo-token')) {
        setIsAuthenticated(true);
        setShowLanding(false);
        setShowOnboarding(false);
      }
    }
  };

  const fetchTransactions = async () => {
    setIsLoading(true);
    try {
      const { session } = await getSession();
      
      if (!session) {
        // Demo mode - load from localStorage
        const localTransactions = JSON.parse(localStorage.getItem('demoTransactions') || '[]');
        setTransactions(localTransactions);
        setIsLoading(false);
        return;
      }

      // Fetch from Supabase backend
      const data = await getTransactions();
      setTransactions(data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
      // Fallback to localStorage for demo mode
      const localTransactions = JSON.parse(localStorage.getItem('demoTransactions') || '[]');
      if (localTransactions.length > 0) {
        setTransactions(localTransactions);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    // Check if using Supabase auth or demo mode
    const { session } = await getSession();
    
    if (session) {
      // Sign out from Supabase
      await supabase.auth.signOut();
    }
    
    // Clear local storage
    localStorage.removeItem('authToken');
    localStorage.removeItem('demoTransactions');
    setIsAuthenticated(false);
    setTransactions([]);
    setShowLanding(true);
  };

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setShowOnboarding(true);
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    
    // Add some demo transactions for better UX
    const demoTransactions: Transaction[] = [
      {
        _id: 'demo-1',
        type: 'expense',
        category: 'Market',
        amount: 450,
        description: 'Haftalık market alışverişi',
        date: new Date().toISOString(),
      },
      {
        _id: 'demo-2',
        type: 'expense',
        category: 'Ulaşım',
        amount: 120,
        description: 'Taksi',
        date: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        _id: 'demo-3',
        type: 'income',
        category: 'Maaş',
        amount: 15000,
        description: 'Aylık maaş',
        date: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
      {
        _id: 'demo-4',
        type: 'expense',
        category: 'Restoran',
        amount: 280,
        description: 'Akşam yemeği',
        date: new Date(Date.now() - 86400000 * 3).toISOString(),
      },
      {
        _id: 'demo-5',
        type: 'expense',
        category: 'Abonelik',
        amount: 99,
        description: 'Netflix',
        date: new Date(Date.now() - 86400000 * 5).toISOString(),
      },
    ];
    
    // Save to localStorage for demo mode
    localStorage.setItem('demoTransactions', JSON.stringify(demoTransactions));
    setTransactions(demoTransactions);
  };

  const handleDemoMode = () => {
    // Set demo token
    localStorage.setItem('authToken', 'demo-token-' + Date.now());
    setShowLanding(false);
    setIsAuthenticated(true);
    setShowOnboarding(false);
    
    // Load demo data
    handleOnboardingComplete();
  };

  const handleLoginClick = () => {
    setShowLanding(false);
    setAuthMode('login');
  };

  const handleRegisterClick = () => {
    setShowLanding(false);
    setAuthMode('register');
  };

  const handleBackToLanding = () => {
    setShowLanding(true);
    setIsAuthenticated(false);
    setAuthMode('login');
  };

  const loadUserProfile = () => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setUserProfile(profile);
    } else {
      // Load from userName if exists (legacy support)
      const userName = localStorage.getItem('userName');
      if (userName) {
        const [firstName = 'Kullanıcı', lastName = ''] = userName.split(' ');
        setUserProfile({
          firstName,
          lastName,
          email: '',
          phone: '',
          city: '',
          birthDate: ''
        });
      }
    }
  };

  const saveUserProfile = (profile: UserProfile) => {
    localStorage.setItem('userProfile', JSON.stringify(profile));
    setUserProfile(profile);
  };

  // Show landing page first
  if (showLanding) {
    return (
      <LandingPage 
        onLogin={handleLoginClick}
        onRegister={handleRegisterClick}
        onDemo={handleDemoMode}
      />
    );
  }

  // Show auth page if not authenticated
  if (!isAuthenticated) {
    return <AuthPage onAuthSuccess={handleAuthSuccess} onBackToLanding={handleBackToLanding} />;
  }

  // Show onboarding if authenticated but onboarding not completed
  if (showOnboarding) {
    return <OnboardingGoals onComplete={handleOnboardingComplete} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard
            transactions={transactions}
            isLoading={isLoading}
            onRefresh={fetchTransactions}
            onNavigate={(page) => setCurrentPage(page)}
            userProfile={userProfile}
          />
        );
      case 'accounts':
        return <Accounts />;
      case 'reports':
        return <Reports />;
      case 'recurring':
        return <RecurringTransactions />;
      case 'goals':
        return <Goals />;
      case 'planning':
        return <Planning />;
      case 'networth':
        return <NetWorth />;
      case 'budget':
        return <Budget transactions={transactions} />;
      case 'investments':
        return <Investments />;
      case 'ai-chat':
        return <AIChat />;
      case 'settings':
        return <Settings userProfile={userProfile} onSaveProfile={saveUserProfile} />;
      case 'landing':
        return <LandingPage />;
      default:
        return <Dashboard transactions={transactions} isLoading={isLoading} onRefresh={fetchTransactions} userProfile={userProfile} />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen flex">
      <div className="w-full max-w-[1600px] mx-auto grid lg:grid-cols-[280px_1fr]">
        <Sidebar 
          currentPage={currentPage} 
          onPageChange={setCurrentPage} 
          onLogout={handleLogout} 
          userProfile={userProfile} 
          onTransactionAdded={fetchTransactions}
        />
        
        <div className="content-area p-6 lg:p-10">
          <main id="page-content">
            {renderPage()}
          </main>
        </div>
      </div>
    </div>
  );
}