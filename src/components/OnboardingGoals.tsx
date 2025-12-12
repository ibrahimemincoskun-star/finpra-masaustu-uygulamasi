import { useState } from 'react';
import { ShoppingBag, Receipt, TrendingUp, Calendar, Wallet, Shield, Target, CheckCircle2 } from 'lucide-react';
import logoImage from 'figma:asset/819424c8818257754201176b85955e37baa6bd5c.png';

type OnboardingGoalsProps = {
  onComplete: () => void;
};

type Goal = {
  id: string;
  title: string;
  icon: React.ReactNode;
};

export default function OnboardingGoals({ onComplete }: OnboardingGoalsProps) {
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState(1);

  const goals: Goal[] = [
    {
      id: 'cancel-subscriptions',
      title: 'Abonelikleri iptal et',
      icon: <ShoppingBag className="w-6 h-6" />,
    },
    {
      id: 'lower-bills',
      title: 'Faturalarımı düşür',
      icon: <Receipt className="w-6 h-6" />,
    },
    {
      id: 'track-spending',
      title: 'Harcamalarımı takip et',
      icon: <TrendingUp className="w-6 h-6" />,
    },
    {
      id: 'create-budget',
      title: 'Bütçe oluştur',
      icon: <Calendar className="w-6 h-6" />,
    },
    {
      id: 'track-net-worth',
      title: 'Net değerimi takip et',
      icon: <Wallet className="w-6 h-6" />,
    },
    {
      id: 'monitor-credit',
      title: 'Kredi skorumu izle',
      icon: <Shield className="w-6 h-6" />,
    },
    {
      id: 'no-spend-challenge',
      title: 'Harcama yapma challenge',
      icon: <Target className="w-6 h-6" />,
    },
  ];

  const toggleGoal = (goalId: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goalId)
        ? prev.filter((id) => id !== goalId)
        : [...prev, goalId]
    );
  };

  const handleContinue = () => {
    // Save selected goals to localStorage or API
    localStorage.setItem('userGoals', JSON.stringify(selectedGoals));
    onComplete();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        {/* Header with Finpra Logo and steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <img src={logoImage} alt="Finpra Logo" className="h-12 mix-blend-darken" />
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full">
                <CheckCircle2 className="w-5 h-5" />
                <span className="font-semibold">Hedeflerinizi seçin</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-xl p-12 lg:p-16">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Left side - Text */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Nasıl yardımcı olabiliriz?
              </h2>
              <p className="text-lg text-gray-600">
                Finpra, en iyi finansal hayatınızı yaşamanıza yardımcı olmak için burada.
              </p>
            </div>

            {/* Right side - Goal Cards */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-2 gap-4 mb-6">
                {goals.map((goal) => (
                  <button
                    key={goal.id}
                    onClick={() => toggleGoal(goal.id)}
                    className={`p-6 rounded-2xl border-2 transition-all duration-200 text-left hover:scale-105 ${
                      selectedGoals.includes(goal.id)
                        ? 'border-indigo-600 bg-indigo-50 shadow-lg'
                        : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                    }`}
                  >
                    <div
                      className={`mb-3 ${
                        selectedGoals.includes(goal.id) ? 'text-indigo-600' : 'text-gray-700'
                      }`}
                    >
                      {goal.icon}
                    </div>
                    <div
                      className={`text-sm font-medium leading-snug ${
                        selectedGoals.includes(goal.id) ? 'text-indigo-900' : 'text-gray-900'
                      }`}
                    >
                      {goal.title}
                    </div>
                  </button>
                ))}
              </div>

              {/* Continue Button */}
              <button
                onClick={handleContinue}
                disabled={selectedGoals.length === 0}
                className="w-full bg-gray-900 text-white py-4 rounded-full font-bold hover:bg-gray-800 transition shadow-lg disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Devam Et
              </button>
            </div>
          </div>
        </div>

        {/* Skip option */}
        <div className="text-center mt-6">
          <button
            onClick={onComplete}
            className="text-gray-500 hover:text-gray-700 font-medium text-sm"
          >
            Şimdi değil, atla
          </button>
        </div>
      </div>
    </div>
  );
}