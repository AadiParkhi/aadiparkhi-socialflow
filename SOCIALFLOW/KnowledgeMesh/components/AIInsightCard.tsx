import React from 'react';

interface AIInsightCardProps {
  type: string;
  title: string;
  papers: number;
  color: 'purple' | 'blue' | 'indigo'; // restrict to allowed colors
}

const colorMap: Record<AIInsightCardProps['color'], string> = {
  purple: 'bg-purple-100 text-purple-800',
  blue: 'bg-blue-100 text-blue-800',
  indigo: 'bg-indigo-100 text-indigo-800',
};

const AIInsightCard: React.FC<AIInsightCardProps> = ({ type, title, papers, color }) => (
  <div className="p-4 border border-gray-100 rounded-lg hover:bg-gray-50">
    <div className="flex items-center justify-between mb-2">
      <span className={`px-2 py-1 text-xs rounded-full ${colorMap[color]}`}>
        {type}
      </span>
      <span className="text-sm text-gray-500">{papers} papers</span>
    </div>
    <h3 className="font-medium text-gray-900">{title}</h3>
  </div>
);

export default AIInsightCard;
