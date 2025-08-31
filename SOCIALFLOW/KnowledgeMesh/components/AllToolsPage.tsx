import React from 'react';
import NavigationSidebar from './NavigationSidebar';
import { FileText, Brain, Link, Search, Upload, BarChart3 } from 'lucide-react';

const AllToolsPage = () => {
  const tools = [
    {
      icon: FileText,
      title: 'Paper Summarization',
      description: 'Generate AI-powered summaries of research papers',
      color: 'blue',
      status: 'Active'
    },
    {
      icon: Brain,
      title: 'Topic Clustering',
      description: 'Automatically group papers by research topics',
      color: 'purple',
      status: 'Active'
    },
    {
      icon: Link,
      title: 'Citation Finder',
      description: 'Discover related papers and citations',
      color: 'indigo',
      status: 'Active'
    },
    {
      icon: Search,
      title: 'Semantic Search',
      description: 'Search papers by meaning, not just keywords',
      color: 'green',
      status: 'Coming Soon'
    },
    {
      icon: Upload,
      title: 'Batch Processing',
      description: 'Process multiple papers simultaneously',
      color: 'orange',
      status: 'Coming Soon'
    },
    {
      icon: BarChart3,
      title: 'Research Analytics',
      description: 'Visualize research trends and patterns',
      color: 'pink',
      status: 'Coming Soon'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: Record<string, string> = {
      blue: 'bg-blue-100 text-blue-800',
      purple: 'bg-purple-100 text-purple-800',
      indigo: 'bg-indigo-100 text-indigo-800',
      green: 'bg-green-100 text-green-800',
      orange: 'bg-orange-100 text-orange-800',
      pink: 'bg-pink-100 text-pink-800'
    };
    return colorMap[color] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <NavigationSidebar sidebarOpen={false} setSidebarOpen={() => {}} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <h1 className="text-2xl font-semibold text-gray-900">All AI Tools</h1>
          <p className="text-gray-600 mt-1">Comprehensive suite of AI-powered research tools</p>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${getColorClasses(tool.color)}`}>
                    <tool.icon className="w-6 h-6" />
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    tool.status === 'Active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {tool.status}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{tool.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{tool.description}</p>
                
                <button className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                  tool.status === 'Active'
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}>
                  {tool.status === 'Active' ? 'Use Tool' : 'Coming Soon'}
                </button>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AllToolsPage;
