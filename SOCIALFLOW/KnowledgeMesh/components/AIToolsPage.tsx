import React from 'react';
import NavigationSidebar from './NavigationSidebar';
import TopicClusterCard from './TopicClusterCard';
import { FileText, Brain, Link } from 'lucide-react';

interface Cluster {
  topic: string;
  count: number;
  color: string;
  colorClass: string;
}

const colorMap: Record<string, string> = {
  purple: 'bg-purple-100 text-purple-800',
  blue: 'bg-blue-100 text-blue-800',
  indigo: 'bg-indigo-100 text-indigo-800',
  pink: 'bg-pink-100 text-pink-800',
};

const AIToolsPage = () => {
  const clusters: Cluster[] = [
    { topic: 'Transformers', count: 8, color: 'blue', colorClass: colorMap.blue },
    { topic: 'Attention', count: 12, color: 'purple', colorClass: colorMap.purple },
    { topic: 'BERT', count: 6, color: 'indigo', colorClass: colorMap.indigo },
    { topic: 'GPT', count: 9, color: 'pink', colorClass: colorMap.pink },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <NavigationSidebar
        sidebarOpen={false}
        setSidebarOpen={function (open: boolean): void {
          throw new Error('Function not implemented.');
        }}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <h1 className="text-2xl font-semibold text-gray-900">AI Research Tools</h1>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Summarization Panel */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-blue-600" />
                Summarization
              </h2>
              <div className="space-y-4">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-2">Attention Is All You Need</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    This paper introduces the Transformer architecture...
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">Generated 2 hours ago</span>
                    <button className="text-blue-600 text-sm hover:text-blue-800">View Full</button>
                  </div>
                </div>
                <button className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600">
                  + Generate New Summary
                </button>
              </div>
            </div>

            {/* Topic Clustering */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Brain className="w-5 h-5 mr-2 text-purple-600" />
                Topic Clusters
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {clusters.map((cluster, index) => (
                  <TopicClusterCard
                    key={index}
                    cluster={cluster}
                  />
                ))}
              </div>
            </div>

            {/* Citation Finder */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Link className="w-5 h-5 mr-2 text-indigo-600" />
                Citation Finder
              </h2>
              <div className="space-y-3">
                {[
                  { title: 'BERT: Pre-training...', citations: 15420, relevance: 95 },
                  { title: 'RoBERTa: A Robustly...', citations: 8932, relevance: 87 },
                  { title: 'GPT-2: Language Models...', citations: 12045, relevance: 82 },
                ].map((paper, index) => (
                  <div key={index} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <h3 className="font-medium text-gray-900 text-sm mb-1">{paper.title}</h3>
                    <div className="flex justify-between items-center text-xs text-gray-600">
                      <span>{paper.citations} citations</span>
                      <span className="text-green-600">{paper.relevance}% relevant</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AIToolsPage;
