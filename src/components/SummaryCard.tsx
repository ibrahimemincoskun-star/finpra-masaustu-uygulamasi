import { CaretUp } from 'lucide-react';

type SummaryCardProps = {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend: string;
  trendColor: string;
};

export default function SummaryCard({ title, value, icon, trend, trendColor }: SummaryCardProps) {
  return (
    <div className="summary-card bg-white p-5 rounded-xl">
      <p className="text-sm font-semibold text-gray-800 mb-2">{title}</p>
      <p className="text-3xl text-gray-900 font-extrabold">{value}</p>
      <div className={`text-xs mt-2 ${trendColor} flex items-center`}>
        {icon}
        <span className="ml-1">{trend}</span>
      </div>
    </div>
  );
}
