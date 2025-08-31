import { Menu, Search, Filter, BookOpen, Brain, Users } from 'lucide-react';
import NavigationSidebar from '../components/NavigationSidebar';
import StatsCard from '../components/StatsCard';
import PaperCard from './PaperCard';
import AIInsightCard from './AIInsightCard';
import React from 'react';

const colorMap: Record<string, string> = {
  blue: 'bg-blue-100 text-blue-800',
  purple: 'bg-purple-100 text-purple-800',
  indigo: 'bg-indigo-100 text-indigo-800',
  pink: 'bg-pink-100 text-pink-800', // fallback if needed
};

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-50">
      <NavigationSidebar sidebarOpen={false} setSidebarOpen={() => {}} />
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center">
              <button className="lg:hidden mr-4">
                <Menu className="w-6 h-6" />
              </button>
              <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search papers, topics, authors..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-80"
                />
              </div>
              <button className="p-2 text-gray-500 hover:text-gray-700">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <StatsCard
              label="Papers in Library"
              value="24"
              icon={BookOpen}
              color="blue"
            />
            <StatsCard
              label="AI Summaries"
              value="18"
              icon={Brain}
              color="purple"
            />
            <StatsCard
              label="Collaborations"
              value="7"
              icon={Users}
              color="indigo"
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <PaperCard title={''} authors={''} date={''} status={'summarized'} />
            <AIInsightCard type={''} title={''} papers={0} color="blue" />
          </div>
        </main>
      </div>
    </div>
  );
}
