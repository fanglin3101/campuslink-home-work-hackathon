import React, { useState, useEffect } from 'react';
import { Plus, Search, MapPin, Calendar, DollarSign, Home, UserPlus, Building, Heart, Share2, Eye } from 'lucide-react';
import { getHousingListings } from '../../services/housingService';
import type { HousingListing } from '../../services/housingService';

interface HousingListProps {
  onCreateListing: () => void;
  refreshTrigger: number;
}

const HousingList: React.FC<HousingListProps> = ({ onCreateListing, refreshTrigger }) => {
  const [listings, setListings] = useState<HousingListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');

  const typeOptions = [
    { value: 'all', label: 'All Types', icon: Home },
    { value: 'sublet', label: 'Sublet', icon: Home },
    { value: 'roommate', label: 'Roommate', icon: UserPlus },
    { value: 'dorm', label: 'Dorm', icon: Building }
  ];

  const priceOptions = [
    { value: 'all', label: 'All Prices' },
    { value: '0-500000', label: 'Under ₩500K' },
    { value: '500000-1000000', label: '₩500K - ₩1M' },
    { value: '1000000-1500000', label: '₩1M - ₩1.5M' },
    { value: '1500000+', label: 'Over ₩1.5M' }
  ];

  const fetchListings = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getHousingListings();
      setListings(data);
    } catch (err) {
      console.error('Error fetching listings:', err);
      setError('Failed to load listings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, [refreshTrigger]);

  const filteredListings = listings.filter(listing => {
    // Search filter
    const matchesSearch = searchTerm === '' || 
      listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      listing.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      listing.description.toLowerCase().includes(searchTerm.toLowerCase());

    // Type filter
    const matchesType = selectedType === 'all' || listing.type === selectedType;

    // Price filter
    let matchesPrice = true;
    if (priceRange !== 'all') {
      const price = parseInt(listing.price);
      if (priceRange === '0-500000') {
        matchesPrice = price < 500000;
      } else if (priceRange === '500000-1000000') {
        matchesPrice = price >= 500000 && price < 1000000;
      } else if (priceRange === '1000000-1500000') {
        matchesPrice = price >= 1000000 && price < 1500000;
      } else if (priceRange === '1500000+') {
        matchesPrice = price >= 1500000;
      }
    }

    return matchesSearch && matchesType && matchesPrice;
  });

  const formatPrice = (price: string) => {
    const num = parseInt(price);
    if (num >= 1000000) {
      return `₩${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `₩${(num / 1000).toFixed(0)}K`;
    }
    return `₩${num}`;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-sm p-6">
                  <div className="h-48 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-lg font-medium mb-2">{error}</div>
          <button
            onClick={fetchListings}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Housing</h1>
            <p className="text-gray-600">Find your perfect place or roommate</p>
          </div>
          <button
            onClick={onCreateListing}
            className="mt-4 sm:mt-0 inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl font-medium"
          >
            <Plus className="w-5 h-5 mr-2" />
            Create Listing
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by title, location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Type Filter */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {typeOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            {/* Price Filter */}
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {priceOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            {filteredListings.length} listing{filteredListings.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Listings Grid */}
        {filteredListings.length === 0 ? (
          <div className="text-center py-12">
            <Home className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No listings found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search criteria or create a new listing.</p>
            <button
              onClick={onCreateListing}
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create First Listing
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((listing) => {
              const TypeIcon = typeOptions.find(t => t.value === listing.type)?.icon || Home;
              
              return (
                <div key={listing.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
                  {/* Image */}
                  <div className="relative h-48 bg-gray-200">
                    {listing.images && listing.images.length > 0 ? (
                      <img
                        src={listing.images[0]}
                        alt={listing.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Home className="w-12 h-12 text-gray-400" />
                      </div>
                    )}
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center px-2 py-1 bg-white bg-opacity-90 text-xs font-medium text-gray-700 rounded-full">
                        <TypeIcon className="w-3 h-3 mr-1" />
                        {listing.type.charAt(0).toUpperCase() + listing.type.slice(1)}
                      </span>
                    </div>
                    {listing.images && listing.images.length > 1 && (
                      <div className="absolute top-3 right-3">
                        <span className="inline-flex items-center px-2 py-1 bg-black bg-opacity-60 text-xs font-medium text-white rounded-full">
                          <Eye className="w-3 h-3 mr-1" />
                          {listing.images.length}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                        {listing.title}
                      </h3>
                      <div className="flex items-center space-x-2 ml-2">
                        <button className="p-1 text-gray-400 hover:text-red-500 transition-colors">
                          <Heart className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-gray-400 hover:text-blue-500 transition-colors">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span className="truncate">{listing.location}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <DollarSign className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span className="font-medium text-gray-900">{formatPrice(listing.price)}/month</span>
                      </div>
                      {(listing.availableFrom || listing.availableTo) && (
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
                          <span>
                            {listing.availableFrom && formatDate(listing.availableFrom)}
                            {listing.availableFrom && listing.availableTo && ' - '}
                            {listing.availableTo && formatDate(listing.availableTo)}
                          </span>
                        </div>
                      )}
                    </div>

                    <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                      {listing.description}
                    </p>

                    {/* Amenities */}
                    {listing.amenities && listing.amenities.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {listing.amenities.slice(0, 3).map((amenity) => (
                          <span
                            key={amenity}
                            className="inline-block px-2 py-1 bg-gray-100 text-xs text-gray-700 rounded-full"
                          >
                            {amenity}
                          </span>
                        ))}
                        {listing.amenities.length > 3 && (
                          <span className="inline-block px-2 py-1 bg-gray-100 text-xs text-gray-700 rounded-full">
                            +{listing.amenities.length - 3} more
                          </span>
                        )}
                      </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-medium">
                            {listing.userName?.charAt(0) || 'U'}
                          </span>
                        </div>
                        <div className="ml-2">
                          <p className="text-sm font-medium text-gray-900">{listing.userName || 'Anonymous'}</p>
                          <p className="text-xs text-gray-500">
                            {listing.createdAt && new Date(listing.createdAt.toDate()).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors">
                        Contact
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default HousingList;
