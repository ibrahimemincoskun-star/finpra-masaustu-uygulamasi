import { useState, useEffect } from 'react';
import { 
  Target, Plus, TrendingUp, Calendar, DollarSign, Trophy,
  Star, Zap, Gift, Award, Clock, CheckCircle2, Trash2,
  Edit2, Sparkles, TrendingDown, PiggyBank
} from 'lucide-react';

type Goal = {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  category: string;
  color: string;
  createdAt: string;
  isCompleted: boolean;
  monthlyProgress?: { month: number; saved: number; target: number; monthName: string }[];
};

type Transaction = {
  _id: string;
  type: 'income' | 'expense';
  amount: number;
  date: string;
};

type Account = {
  _id: string;
  name: string;
  type: 'credit' | 'bank' | 'savings' | 'investment';
  balance: number;
  currency: 'TRY' | 'USD' | 'EUR' | 'GBP' | 'MKD';
};

export default function Goals() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(0);
  const [showAllMonths, setShowAllMonths] = useState(false);
  const [selectedAccountId, setSelectedAccountId] = useState<string>('');

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    targetAmount: '',
    targetDate: '',
    category: 'other',
  });

  useEffect(() => {
    loadGoals();
    loadTransactions();
    loadAccounts();
  }, []);

  const loadGoals = () => {
    const savedGoals = localStorage.getItem('financialGoals');
    if (savedGoals) {
      setGoals(JSON.parse(savedGoals));
    }
  };

  const loadTransactions = () => {
    const demoTransactions = JSON.parse(localStorage.getItem('demoTransactions') || '[]');
    setTransactions(demoTransactions);
  };

  const loadAccounts = () => {
    const savedAccounts = JSON.parse(localStorage.getItem('finpraAccounts') || '[]');
    // Filter only bank accounts (type: 'bank')
    const bankAccounts = savedAccounts.filter((acc: Account) => acc.type === 'bank');
    setAccounts(bankAccounts);
  };

  const saveGoals = (newGoals: Goal[]) => {
    localStorage.setItem('financialGoals', JSON.stringify(newGoals));
    setGoals(newGoals);
  };

  const calculateFinancialStats = () => {
    const now = new Date();
    const threeMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 3, 1);
    
    const recentTransactions = transactions.filter(t => new Date(t.date) >= threeMonthsAgo);
    
    const totalIncome = recentTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpense = recentTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const monthsCount = 3;
    const avgMonthlyIncome = totalIncome / monthsCount;
    const avgMonthlyExpense = totalExpense / monthsCount;
    const avgMonthlySavings = avgMonthlyIncome - avgMonthlyExpense;
    
    return {
      avgMonthlyIncome,
      avgMonthlyExpense,
      avgMonthlySavings,
      savingsRate: avgMonthlyIncome > 0 ? (avgMonthlySavings / avgMonthlyIncome) * 100 : 0
    };
  };

  const getAISuggestion = (goal: Goal) => {
    const stats = calculateFinancialStats();
    const targetDate = new Date(goal.targetDate);
    const today = new Date();
    const monthsRemaining = Math.max(1, Math.ceil((targetDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 30)));
    const remainingAmount = goal.targetAmount - goal.currentAmount;
    const requiredMonthlySaving = remainingAmount / monthsRemaining;
    
    const canAfford = stats.avgMonthlySavings >= requiredMonthlySaving;
    const suggestedAmount = Math.min(requiredMonthlySaving, stats.avgMonthlySavings * 0.7);
    
    let difficulty: 'easy' | 'medium' | 'hard';
    if (requiredMonthlySaving <= stats.avgMonthlySavings * 0.3) {
      difficulty = 'easy';
    } else if (requiredMonthlySaving <= stats.avgMonthlySavings * 0.7) {
      difficulty = 'medium';
    } else {
      difficulty = 'hard';
    }
    
    return {
      requiredMonthlySaving,
      suggestedAmount,
      monthsRemaining,
      canAfford,
      difficulty,
      message: canAfford 
        ? `Harika! Aylık ₺${Math.ceil(requiredMonthlySaving).toLocaleString('tr-TR')} biriktirerek hedefinize ulaşabilirsiniz.`
        : `Bu hedef için aylık ₺${Math.ceil(requiredMonthlySaving).toLocaleString('tr-TR')} gerekli. Mevcut tasarruf oranınızla bu zorlu olabilir. Hedef tarihini uzatmayı veya harcamalarınızı azaltmayı düşünün.`
    };
  };

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, React.ReactNode> = {
      electronics: '📱',
      travel: '✈️',
      car: '🚗',
      home: '🏠',
      education: '🎓',
      wedding: '💍',
      emergency: '🚨',
      other: '🎯'
    };
    return icons[category] || '🎯';
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      electronics: '#3b82f6',
      travel: '#8b5cf6',
      car: '#ef4444',
      home: '#10b981',
      education: '#f59e0b',
      wedding: '#ec4899',
      emergency: '#dc2626',
      other: '#6b7280'
    };
    return colors[category] || '#6b7280';
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Calculate monthly breakdown
    const targetDate = new Date(formData.targetDate);
    const today = new Date();
    const monthsRemaining = Math.max(1, Math.ceil((targetDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 30)));
    const monthlyTarget = parseFloat(formData.targetAmount) / monthsRemaining;
    
    const monthlyProgress = [];
    const monthNames = [
      'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
      'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
    ];
    
    for (let i = 0; i < monthsRemaining; i++) {
      const monthDate = new Date(today.getFullYear(), today.getMonth() + i, 1);
      const monthName = `${monthNames[monthDate.getMonth()]} ${monthDate.getFullYear()}`;
      
      monthlyProgress.push({
        month: i + 1,
        saved: 0,
        target: monthlyTarget,
        monthName: monthName
      });
    }
    
    const newGoal: Goal = {
      id: Date.now().toString(),
      name: formData.name,
      targetAmount: parseFloat(formData.targetAmount),
      currentAmount: 0,
      targetDate: formData.targetDate,
      category: formData.category,
      color: getCategoryColor(formData.category),
      createdAt: new Date().toISOString(),
      isCompleted: false,
      monthlyProgress: monthlyProgress
    };
    
    saveGoals([...goals, newGoal]);
    setShowAddModal(false);
    setFormData({ name: '', targetAmount: '', targetDate: '', category: 'other' });
  };

  const handleDeposit = (amount: number, monthIndex: number) => {
    if (!selectedGoal || !selectedGoal.monthlyProgress) return;
    
    const updatedGoals = goals.map(goal => {
      if (goal.id === selectedGoal.id && goal.monthlyProgress) {
        const updatedMonthlyProgress = [...goal.monthlyProgress];
        const currentMonthProgress = updatedMonthlyProgress[monthIndex];
        
        // Update the selected month's saved amount
        currentMonthProgress.saved = Math.min(
          currentMonthProgress.saved + amount,
          currentMonthProgress.target
        );
        
        // Calculate total saved
        const totalSaved = updatedMonthlyProgress.reduce((sum, month) => sum + month.saved, 0);
        
        return {
          ...goal,
          monthlyProgress: updatedMonthlyProgress,
          currentAmount: totalSaved,
          isCompleted: totalSaved >= goal.targetAmount
        };
      }
      return goal;
    });
    
    saveGoals(updatedGoals);
    setShowDepositModal(false);
    setSelectedGoal(null);
    setSelectedMonthIndex(0);
  };

  const deleteGoal = (id: string) => {
    if (confirm('Bu hedefi silmek istediğinizden emin misiniz?')) {
      saveGoals(goals.filter(g => g.id !== id));
    }
  };

  const getProgressPercentage = (goal: Goal) => {
    return Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  };

  const getMilestones = (goal: Goal) => {
    const milestones = [
      { percent: 25, label: 'İyi Başlangıç', icon: Star, unlocked: getProgressPercentage(goal) >= 25 },
      { percent: 50, label: 'Yarı Yol', icon: Zap, unlocked: getProgressPercentage(goal) >= 50 },
      { percent: 75, label: 'Son Sürat', icon: Trophy, unlocked: getProgressPercentage(goal) >= 75 },
      { percent: 100, label: 'Tamamlandı!', icon: Gift, unlocked: goal.isCompleted }
    ];
    return milestones;
  };

  const getTotalSavingsLevel = () => {
    const totalSaved = goals.reduce((sum, g) => sum + g.currentAmount, 0);
    const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
    const completedGoals = goals.filter(g => g.isCompleted).length;
    
    let level = 1;
    let title = 'Yeni Başlayan';
    
    if (completedGoals >= 5) {
      level = 5;
      title = 'Tasarruf Ustası';
    } else if (completedGoals >= 3) {
      level = 4;
      title = 'Hedef Avcısı';
    } else if (completedGoals >= 1) {
      level = 3;
      title = 'Kararlı Biriktirici';
    } else if (totalSaved >= 5000) {
      level = 2;
      title = 'Başlangıç Seviyesi';
    }
    
    return { level, title, completedGoals, totalSaved, totalTarget };
  };

  const activeGoals = goals.filter(g => !g.isCompleted);
  const completedGoals = goals.filter(g => g.isCompleted);
  const stats = getTotalSavingsLevel();

  return (
    <section>
      {/* Header with Gamification Stats */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Finansal Hedeflerim</h2>
            <p className="text-gray-600">Hayallerini gerçeğe dönüştür, hedefe ulaş!</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center space-x-2 bg-[#9bff23] text-black px-6 py-3 rounded-xl font-semibold hover:bg-[#8ee520] transition-all transform hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span>Yeni Hedef</span>
          </button>
        </div>

        {/* Gamification Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between mb-3">
              <Award className="w-8 h-8" />
              <div className="text-right">
                <p className="text-2xl font-bold">Seviye {stats.level}</p>
                <p className="text-sm opacity-90">{stats.title}</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between mb-3">
              <Target className="w-8 h-8" />
              <div className="text-right">
                <p className="text-2xl font-bold">{activeGoals.length}</p>
                <p className="text-sm opacity-90">Aktif Hedef</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between mb-3">
              <CheckCircle2 className="w-8 h-8" />
              <div className="text-right">
                <p className="text-2xl font-bold">{stats.completedGoals}</p>
                <p className="text-sm opacity-90">Tamamlanan</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between mb-3">
              <PiggyBank className="w-8 h-8" />
              <div className="text-right">
                <p className="text-2xl font-bold">₺{Math.floor(stats.totalSaved).toLocaleString('tr-TR')}</p>
                <p className="text-sm opacity-90">Toplam Birikim</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Active Goals */}
      {activeGoals.length === 0 && completedGoals.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
          <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="font-semibold text-gray-900 mb-2">
            Henüz Hedef Yok
          </h3>
          <p className="text-gray-600 mb-6">
            İlk finansal hedefinizi ekleyerek tasarruf yolculuğunuza başlayın!
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center space-x-2 bg-[#9bff23] text-black px-6 py-3 rounded-xl font-semibold hover:bg-[#8ee520] transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>İlk Hedefinizi Ekleyin</span>
          </button>
        </div>
      ) : (
        <>
          {activeGoals.length > 0 && (
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Sparkles className="w-5 h-5 mr-2 text-[#9bff23]" />
                Aktif Hedefler
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {activeGoals.map(goal => {
                  const progress = getProgressPercentage(goal);
                  const milestones = getMilestones(goal);
                  const daysRemaining = Math.ceil((new Date(goal.targetDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                  
                  // Get current month progress
                  const today = new Date();
                  const targetDate = new Date(goal.targetDate);
                  const monthsRemaining = Math.max(1, Math.ceil((targetDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 30)));
                  const monthlyTarget = (goal.targetAmount - goal.currentAmount) / monthsRemaining;
                  
                  // Find current month in monthlyProgress
                  const currentMonthData = goal.monthlyProgress && goal.monthlyProgress[0] ? goal.monthlyProgress[0] : null;
                  const currentMonthProgress = currentMonthData ? (currentMonthData.saved / currentMonthData.target) * 100 : 0;
                  const currentMonthRemaining = currentMonthData ? currentMonthData.target - currentMonthData.saved : monthlyTarget;
                  
                  return (
                    <div 
                      key={goal.id}
                      className="bg-white rounded-2xl p-6 border-2 border-gray-200 hover:shadow-xl transition-all"
                      style={{ borderLeftColor: goal.color, borderLeftWidth: '6px' }}
                    >
                      {/* Goal Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="text-4xl">{getCategoryIcon(goal.category)}</div>
                          <div>
                            <h4 className="font-bold text-gray-900 text-lg">{goal.name}</h4>
                            <p className="text-sm text-gray-500">
                              Hedef: ₺{goal.targetAmount.toLocaleString('tr-TR')}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => {
                              setSelectedGoal(goal);
                              setShowDepositModal(true);
                            }}
                            className="p-2 hover:bg-green-50 rounded-lg transition-colors"
                            title="Para Yatır"
                          >
                            <DollarSign className="w-5 h-5 text-green-600" />
                          </button>
                          <button
                            onClick={() => deleteGoal(goal.id)}
                            className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                            title="Sil"
                          >
                            <Trash2 className="w-5 h-5 text-red-600" />
                          </button>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold text-gray-900">
                            {goal.currentAmount.toLocaleString('tr-TR')}
                          </span>
                          <span className="text-sm font-bold" style={{ color: goal.color }}>
                            %{Math.floor(progress)}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                          <div 
                            className="h-3 rounded-full transition-all duration-500 relative"
                            style={{ 
                              width: `${progress}%`,
                              background: `linear-gradient(to right, ${goal.color}, ${goal.color}dd)`
                            }}
                          >
                            <div className="absolute inset-0 bg-white opacity-20 animate-pulse"></div>
                          </div>
                        </div>
                      </div>

                      {/* Milestones */}
                      <div className="flex items-center justify-between mb-4">
                        {milestones.map((milestone) => {
                          const Icon = milestone.icon;
                          return (
                            <div 
                              key={milestone.percent}
                              className="flex flex-col items-center"
                              title={milestone.label}
                            >
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                                milestone.unlocked 
                                  ? 'bg-[#9bff23] text-black shadow-lg scale-110' 
                                  : 'bg-gray-200 text-gray-400'
                              }`}>
                                <Icon className="w-5 h-5" />
                              </div>
                              <span className="text-xs text-gray-500 mt-1">%{milestone.percent}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Current Month Plan */}
                      {currentMonthData && (
                        <div className="bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 rounded-xl p-4 mb-3">
                          <div className="flex items-center justify-between mb-3">
                            <p className="text-sm font-semibold text-gray-900">
                              🎯 {currentMonthData.monthName}
                            </p>
                            <button
                              onClick={() => {
                                setSelectedGoal(goal);
                                setShowDetailsModal(true);
                              }}
                              className="text-xs text-purple-600 hover:text-purple-800 font-semibold underline"
                            >
                              Detay Göster
                            </button>
                          </div>
                          
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-gray-600">Aylık Birikim Tutarı:</span>
                            <span className="font-bold text-gray-900">
                              ₺{Math.ceil(currentMonthData.target).toLocaleString('tr-TR')}</span>
                          </div>
                          
                          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden mb-2">
                            <div 
                              className="h-2 rounded-full transition-all duration-500"
                              style={{ 
                                width: `${Math.min(currentMonthProgress, 100)}%`,
                                background: goal.color
                              }}
                            />
                          </div>
                          
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-600">
                              Toplam Ay: {monthsRemaining} ay
                            </span>
                            <span className="font-semibold" style={{ color: goal.color }}>
                              Kalan: ₺{Math.ceil(currentMonthRemaining).toLocaleString('tr-TR')}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Quick Deposit Button */}
                      <button
                        onClick={() => {
                          setSelectedGoal(goal);
                          setShowDepositModal(true);
                        }}
                        className="w-full bg-gradient-to-r from-[#9bff23] to-green-400 text-black py-3 rounded-xl font-semibold hover:shadow-lg transition-all transform hover:scale-105"
                      >
                        Para Yatır
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Completed Goals */}
          {completedGoals.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
                Tamamlanan Hedefler
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {completedGoals.map(goal => (
                  <div 
                    key={goal.id}
                    className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200 relative overflow-hidden"
                  >
                    <div className="absolute top-2 right-2">
                      <CheckCircle2 className="w-8 h-8 text-green-600" />
                    </div>
                    <div className="text-3xl mb-2">{getCategoryIcon(goal.category)}</div>
                    <h4 className="font-bold text-gray-900 mb-1">{goal.name}</h4>
                    <p className="text-lg font-bold text-green-700">
                      ₺{goal.targetAmount.toLocaleString('tr-TR')}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(goal.targetDate).toLocaleDateString('tr-TR')} tarihinde tamamlandı
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Add Goal Modal */}
      {showAddModal && (
        <div 
          className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4"
          style={{ zIndex: 9999 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowAddModal(false);
            }
          }}
        >
          <div className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Yeni Hedef Ekle</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                type="button"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddGoal} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Hedef Adı
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Örn: Yeni iPhone 15 Pro"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9bff23] focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Hedef Tutar (₺)
                </label>
                <input
                  type="number"
                  value={formData.targetAmount}
                  onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                  placeholder="50000"
                  min="0"
                  step="100"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9bff23] focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Hedef Tarih
                </label>
                <input
                  type="date"
                  value={formData.targetDate}
                  onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9bff23] focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Kategori
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9bff23] focus:border-transparent"
                >
                  <option value="electronics">Elektronik 📱</option>
                  <option value="travel">Seyahat ✈️</option>
                  <option value="car">Araba 🚗</option>
                  <option value="home">Ev 🏠</option>
                  <option value="education">Eğitim 🎓</option>
                  <option value="wedding">Düğün 💍</option>
                  <option value="emergency">Acil Durum 🚨</option>
                  <option value="other">Diğer 🎯</option>
                </select>
              </div>

              <div className="flex space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-[#9bff23] text-black rounded-xl font-semibold hover:bg-[#8ee520] transition-colors"
                >
                  Hedef Ekle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Deposit Modal */}
      {showDepositModal && selectedGoal && selectedGoal.monthlyProgress && (
        <div 
          className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4"
          style={{ zIndex: 9999 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowDepositModal(false);
              setSelectedGoal(null);
              setSelectedMonthIndex(0);
              setShowAllMonths(false);
            }
          }}
        >
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-bold text-gray-900">Para Yatır</h3>
              <button
                onClick={() => {
                  setShowDepositModal(false);
                  setSelectedGoal(null);
                  setSelectedMonthIndex(0);
                  setShowAllMonths(false);
                }}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                type="button"
              >
                ✕
              </button>
            </div>

            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center">
                  <Target className="w-7 h-7 text-gray-900" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">{selectedGoal.name}</h4>
                  <p className="text-base text-gray-600">
                    Toplam: ₺{selectedGoal.currentAmount.toLocaleString('tr-TR')} / ₺{selectedGoal.targetAmount.toLocaleString('tr-TR')}
                  </p>
                </div>
              </div>
            </div>

            {/* Current Month Summary */}
            {selectedGoal.monthlyProgress[selectedMonthIndex] && (
              <div className="bg-gray-50 border-2 border-gray-200 rounded-2xl p-6 mb-8">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-gray-900" />
                    <p className="text-base font-bold text-gray-900">
                      Seçili Ay: {selectedGoal.monthlyProgress[selectedMonthIndex].monthName}
                    </p>
                  </div>
                  {selectedMonthIndex === 0 && (
                    <span className="text-sm bg-black text-white px-3 py-1 rounded-full font-semibold">
                      Bu Ay
                    </span>
                  )}
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-base text-gray-700">Aylık Hedef:</span>
                    <span className="text-lg font-bold text-gray-900">
                      ₺{Math.ceil(selectedGoal.monthlyProgress[selectedMonthIndex].target).toLocaleString('tr-TR')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-base text-gray-700">Biriken:</span>
                    <span className="text-lg font-bold text-gray-900">
                      ₺{selectedGoal.monthlyProgress[selectedMonthIndex].saved.toLocaleString('tr-TR')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-base text-gray-700">Kalan:</span>
                    <span className="text-lg font-bold text-gray-900">
                      ₺{Math.ceil(selectedGoal.monthlyProgress[selectedMonthIndex].target - selectedGoal.monthlyProgress[selectedMonthIndex].saved).toLocaleString('tr-TR')}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Account Selection */}
            <div className="mb-8">
              <label className="block text-lg font-bold text-gray-900 mb-4">
                Hangi Hesaptan Transfer Edilsin?
              </label>
              {accounts.length === 0 ? (
                <div className="bg-gray-50 border-2 border-gray-200 rounded-xl p-6 text-center">
                  <PiggyBank className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-base text-gray-600">
                    Henüz banka hesabınız yok. Lütfen önce bir hesap ekleyin.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {accounts.map((account, accountIndex) => {
                    const isSelected = selectedAccountId === accountIndex.toString();
                    
                    return (
                      <div
                        key={accountIndex}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedAccountId(prevId => {
                            const newId = prevId === accountIndex.toString() ? '' : accountIndex.toString();
                            return newId;
                          });
                        }}
                        className={`p-5 rounded-xl border-2 cursor-pointer transition-all ${
                          isSelected
                            ? 'border-[#9bff23] bg-[#9bff23]/10 shadow-lg scale-[1.02]'
                            : 'border-gray-200 bg-white hover:border-gray-400 hover:shadow-md'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                              isSelected
                                ? 'border-[#9bff23] bg-[#9bff23]'
                                : 'border-gray-300 bg-white'
                            }`}>
                              {isSelected && (
                                <CheckCircle2 className="w-5 h-5 text-black" />
                              )}
                            </div>
                            <PiggyBank className="w-6 h-6 text-gray-900" />
                            <div>
                              <p className="text-base font-bold text-gray-900">{account.name}</p>
                              <p className="text-sm text-gray-600">{account.currency} Banka Hesabı</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-gray-900">
                              {account.currency === 'TRY' ? '₺' : account.currency === 'USD' ? '$' : account.currency === 'EUR' ? '€' : '£'}{account.balance.toLocaleString('tr-TR')}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick Amount Buttons */}
            <div className="mb-6">
              <label className="block text-base font-bold text-gray-900 mb-4">
                Hızlı Tutar Seçimi
              </label>
              <div className="grid grid-cols-2 gap-4">
                {[500, 1000, 2500, 5000].map(amount => (
                  <button
                    key={amount}
                    onClick={() => handleDeposit(amount, selectedMonthIndex)}
                    className="px-6 py-4 bg-black text-white rounded-xl text-base font-bold hover:bg-gray-800 transition-all"
                  >
                    +₺{amount.toLocaleString('tr-TR')}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Amount */}
            <div className="mb-6">
              <label className="block text-base font-bold text-gray-900 mb-4">
                Özel Tutar
              </label>
              <div className="flex space-x-3">
                <input
                  id="customAmount"
                  type="number"
                  placeholder="Tutar girin"
                  min="0"
                  step="10"
                  className="flex-1 px-4 py-4 text-base border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
                <button
                  onClick={() => {
                    const input = document.getElementById('customAmount') as HTMLInputElement;
                    const amount = parseFloat(input.value);
                    if (amount > 0) {
                      handleDeposit(amount, selectedMonthIndex);
                    }
                  }}
                  className="px-8 py-4 bg-[#9bff23] text-black rounded-xl text-base font-bold hover:bg-[#8ee520] transition-colors"
                >
                  Yatır
                </button>
              </div>
            </div>

            {/* Toggle All Months */}
            <button
              onClick={() => setShowAllMonths(!showAllMonths)}
              className="w-full mb-6 px-6 py-4 bg-white border-2 border-gray-300 hover:border-gray-400 rounded-xl font-bold text-gray-900 transition-colors flex items-center justify-between text-base"
            >
              <span>{showAllMonths ? '▼ Tüm Ayları Gizle' : '▶ Tüm Ayları Göster / Ay Seç'}</span>
              <span className="text-sm text-gray-600">
                ({selectedGoal.monthlyProgress.length} ay)
              </span>
            </button>

            {/* Monthly Progress List - Collapsible */}
            {showAllMonths && (
              <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
                {selectedGoal.monthlyProgress.map((monthData, index) => {
                  const monthProgress = (monthData.saved / monthData.target) * 100;
                  const remaining = monthData.target - monthData.saved;
                  const isCompleted = monthData.saved >= monthData.target;
                  const isSelected = selectedMonthIndex === index;
                  
                  return (
                    <div
                      key={index}
                      onClick={() => {
                        setSelectedMonthIndex(index);
                        setShowAllMonths(false);
                      }}
                      className={`p-5 rounded-xl border-2 transition-all cursor-pointer ${
                        isSelected 
                          ? 'border-black bg-gray-50' 
                          : isCompleted
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 bg-white hover:border-gray-400'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <span className="text-base font-bold text-gray-900">{monthData.monthName}</span>
                          {isCompleted && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                          {isSelected && !isCompleted && <div className="w-2 h-2 rounded-full bg-black" />}
                          {index === 0 && !isCompleted && <span className="text-xs bg-black text-white px-2 py-1 rounded-full font-semibold">Bu Ay</span>}
                        </div>
                        <span className="text-base font-bold text-gray-900">
                          ₺{monthData.saved.toLocaleString('tr-TR')} / ₺{Math.ceil(monthData.target).toLocaleString('tr-TR')}
                        </span>
                      </div>
                      
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden mb-3">
                        <div 
                          className="h-2 rounded-full transition-all duration-500 bg-black"
                          style={{ 
                            width: `${Math.min(monthProgress, 100)}%`
                          }}
                        />
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-700 font-semibold">
                          {isCompleted ? 'Tamamlandı!' : `Kalan: ₺${Math.ceil(remaining).toLocaleString('tr-TR')}`}
                        </span>
                        <span className="font-bold text-gray-900">
                          %{Math.floor(monthProgress)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <button
              onClick={() => {
                setShowDepositModal(false);
                setSelectedGoal(null);
                setSelectedMonthIndex(0);
                setShowAllMonths(false);
              }}
              className="w-full px-6 py-4 bg-black text-white rounded-xl text-base font-bold hover:bg-gray-800 transition-colors"
            >
              Kapat
            </button>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {showDetailsModal && selectedGoal && selectedGoal.monthlyProgress && (
        <div 
          className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4"
          style={{ zIndex: 9999 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowDetailsModal(false);
              setSelectedGoal(null);
            }
          }}
        >
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-bold text-gray-900">Aylık Birikim Detayları</h3>
              <button
                onClick={() => {
                  setShowDetailsModal(false);
                  setSelectedGoal(null);
                }}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                type="button"
              >
                ✕
              </button>
            </div>

            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center">
                  <Target className="w-7 h-7 text-gray-900" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">{selectedGoal.name}</h4>
                  <p className="text-base text-gray-600">
                    Toplam: ₺{selectedGoal.currentAmount.toLocaleString('tr-TR')} / ₺{selectedGoal.targetAmount.toLocaleString('tr-TR')}
                  </p>
                </div>
              </div>
            </div>

            {/* All Months Progress */}
            <div className="space-y-4 mb-8">
              {selectedGoal.monthlyProgress.map((monthData, index) => {
                const monthProgress = (monthData.saved / monthData.target) * 100;
                const remaining = monthData.target - monthData.saved;
                const isCompleted = monthData.saved >= monthData.target;
                
                return (
                  <div
                    key={index}
                    className={`p-5 rounded-xl border-2 ${
                      isCompleted
                        ? 'border-green-500 bg-green-50'
                        : index === 0
                        ? 'border-black bg-gray-50'
                        : 'border-gray-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <span className="text-lg font-bold text-gray-900">{monthData.monthName}</span>
                        {isCompleted && <CheckCircle2 className="w-6 h-6 text-green-600" />}
                        {index === 0 && !isCompleted && <span className="text-sm bg-black text-white px-3 py-1 rounded-full font-semibold">Bu Ay</span>}
                      </div>
                      <span className="text-base font-bold text-gray-900">
                        ₺{monthData.saved.toLocaleString('tr-TR')} / ₺{Math.ceil(monthData.target).toLocaleString('tr-TR')}
                      </span>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden mb-3">
                      <div 
                        className="h-3 rounded-full transition-all duration-500"
                        style={{ 
                          width: `${Math.min(monthProgress, 100)}%`,
                          background: isCompleted ? '#10b981' : selectedGoal.color
                        }}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between text-base">
                      <span className="text-gray-700 font-semibold">
                        {isCompleted ? 'Tamamlandı!' : `Kalan: ₺${Math.ceil(remaining).toLocaleString('tr-TR')}`}
                      </span>
                      <span className="font-bold text-gray-900">
                        %{Math.floor(monthProgress)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => {
                setShowDetailsModal(false);
                setSelectedGoal(null);
              }}
              className="w-full px-6 py-4 bg-black text-white rounded-xl text-base font-bold hover:bg-gray-800 transition-colors"
            >
              Kapat
            </button>
          </div>
        </div>
      )}
    </section>
  );
}