import React from 'react';

interface PaperCardProps {
  title: string;
  authors: string;
  date: string;
  status: 'summarized' | 'uploaded' | 'analyzed';
}

const statusColorMap: Record<PaperCardProps['status'], string> = {
  summarized: 'bg-green-100 text-green-800',
  uploaded: 'bg-blue-100 text-blue-800',
  analyzed: 'bg-purple-100 text-purple-800',
};

const PaperCard: React.FC<PaperCardProps> = ({ title, authors, date, status }) => {
  return (
    <div className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50">
      <div className="flex-1">
        <h3 className="font-medium text-gray-900 mb-1">{title}</h3>
        <p className="text-sm text-gray-600">
          {authors} • {date}
        </p>
      </div>
      <span className={`px-2 py-1 text-xs rounded-full ${statusColorMap[status]}`}>
        {status}
      </span>
    </div>
  );
};

export default PaperCard;
