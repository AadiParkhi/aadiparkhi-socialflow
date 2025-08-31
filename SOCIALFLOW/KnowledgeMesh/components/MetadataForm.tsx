import React from 'react';
import { Brain } from 'lucide-react';

const tagColorMap: Record<string, string> = {
  'Machine Learning': 'bg-blue-100 text-blue-800',
  'Natural Language Processing': 'bg-purple-100 text-purple-800',
  'Deep Learning': 'bg-indigo-100 text-indigo-800',
};

const MetadataForm = () => (
  <div className="bg-white rounded-xl shadow-sm p-6">
    <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
      <Brain className="w-5 h-5 mr-2 text-purple-600" />
      AI-Generated Metadata
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
        <input 
          type="text" 
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
          placeholder="Detected title will appear here..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Authors</label>
        <input 
          type="text" 
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
          placeholder="Detected authors will appear here..."
        />
      </div>

      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-2">Abstract</label>
        <textarea 
          rows={4}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
          placeholder="AI-extracted abstract will appear here..."
        ></textarea>
      </div>

      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-2">Tags & Categories</label>
        <div className="flex flex-wrap gap-2 mb-3">
          {['Machine Learning', 'Natural Language Processing', 'Deep Learning'].map((tag) => (
            <span key={tag} className={`px-3 py-1 rounded-full text-sm ${tagColorMap[tag] || 'bg-gray-100 text-gray-800'}`}>
              {tag} <button className="ml-1 text-blue-600">×</button>
            </span>
          ))}
        </div>
        <input 
          type="text" 
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
          placeholder="Add custom tags..."
        />
      </div>
    </div>

    <div className="flex justify-end space-x-4 mt-6">
      <button className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
        Cancel
      </button>
      <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
        Upload & Process
      </button>
    </div>
  </div>
);

export default MetadataForm;
