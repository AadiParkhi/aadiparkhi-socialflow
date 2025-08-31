import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  color: string; // color key like 'blue', 'purple', etc.
}

const colorMap: Record<string, { bg: string; text: string }> = {
  blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
  indigo: { bg: 'bg-indigo-100', text: 'text-indigo-600' },
  green: { bg: 'bg-green-100', text: 'text-green-600' },
  pink: { bg: 'bg-pink-100', text: 'text-pink-600' },
};

const StatsCard: React.FC<StatsCardProps> = ({ label, value, icon: Icon, color }) => {
  const classes = colorMap[color] || { bg: 'bg-gray-100', text: 'text-gray-600' };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-center">
        <div className={`${classes.bg} w-12 h-12 rounded-lg flex items-center justify-center mr-4`}>
          <Icon className={`${classes.text} w-6 h-6`} />
        </div>
        <div>
          <p className="text-sm text-gray-600">{label}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
