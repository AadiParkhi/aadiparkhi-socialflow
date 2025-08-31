import React from 'react';

interface NavigationSidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const NavigationSidebar: React.FC<NavigationSidebarProps> = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <nav className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
      sidebarOpen ? 'translate-x-0' : '-translate-x-full'
    }`}>
      <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900">KnowledgeMesh</h1>
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <div className="px-6 py-4">
        <ul className="space-y-2">
          <li>
            <a href="/" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">
              Dashboard
            </a>
          </li>
          <li>
            <a href="/ai-tools" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">
              AI Tools
            </a>
          </li>
          <li>
            <a href="/upload" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">
              Upload Papers
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default NavigationSidebar;
