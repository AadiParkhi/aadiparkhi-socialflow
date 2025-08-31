import React from 'react';

interface TopicClusterCardProps {
  cluster: {
    topic: string;
    count: number;
    color: string; // color key like 'blue', 'purple', etc.
  };
}

const colorMap: Record<string, { bg: string; border: string; text: string; subText: string }> = {
  blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-900', subText: 'text-blue-700' },
  purple: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-900', subText: 'text-purple-700' },
  indigo: { bg: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-900', subText: 'text-indigo-700' },
  pink: { bg: 'bg-pink-50', border: 'border-pink-200', text: 'text-pink-900', subText: 'text-pink-700' },
  green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-900', subText: 'text-green-700' },
};

const TopicClusterCard: React.FC<TopicClusterCardProps> = ({ cluster }) => {
  const classes = colorMap[cluster.color] || {
    bg: 'bg-gray-50',
    border: 'border-gray-200',
    text: 'text-gray-900',
    subText: 'text-gray-700',
  };

  return (
    <div
      className={`${classes.bg} ${classes.border} p-3 rounded-lg hover:bg-opacity-80 cursor-pointer transition-colors`}
    >
      <h3 className={`font-medium ${classes.text} text-sm mb-1`}>{cluster.topic}</h3>
      <p className={`text-xs ${classes.subText}`}>{cluster.count} papers</p>
    </div>
  );
};

export default TopicClusterCard;
