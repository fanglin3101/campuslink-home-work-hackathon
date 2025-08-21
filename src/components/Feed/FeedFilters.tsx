import React from 'react';
import { Search, Home, Briefcase, Package, Wrench, Calendar, Users } from 'lucide-react';

interface FeedFiltersProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const FeedFilters: React.FC<FeedFiltersProps> = ({
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange
}) => {
  const categories = [
    { id: 'All', label: 'All', icon: Package, count: 0 },
    { id: 'Housing', label: 'Housing', icon: Home, count: 0 },
    { id: 'Jobs', label: 'Jobs', icon: Briefcase, count: 0 },
    { id: 'Items', label: 'Items', icon: Package, count: 0 },
    { id: 'Services', label: 'Services', icon: Wrench, count: 0 },
    { id: 'Events', label: 'Events', icon: Calendar, count: 0 },
    { id: 'Groups', label: 'Groups', icon: Users, count: 0 }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search posts by title, description, or location..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
        />
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.id;
          
          return (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{category.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default FeedFilters;
