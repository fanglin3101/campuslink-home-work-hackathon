import React from 'react';
import { ArrowLeft, MapPin, Calendar, DollarSign, Users, Star, Phone, Mail, Shield, Wifi, Car, Home } from 'lucide-react';

interface HousingListing {
  id: string;
  title: string;
  location: string;
  price: string;
  type: 'room' | 'apartment' | 'house' | 'studio';
  images: string[];
  description: string;
  amenities: string[];
  contact: string;
  available: boolean;
  postedBy: string;
  postedDate: string;
  university: string;
}

interface HousingDetailsProps {
  listing: HousingListing;
  onBack: () => void;
}

const HousingDetails: React.FC<HousingDetailsProps> = ({ listing, onBack }) => {
  const getAmenityIcon = (amenity: string) => {
    const amenityLower = amenity.toLowerCase();
    if (amenityLower.includes('wifi') || amenityLower.includes('internet')) return <Wifi className="w-4 h-4" />;
    if (amenityLower.includes('parking') || amenityLower.includes('car')) return <Car className="w-4 h-4" />;
    if (amenityLower.includes('security') || amenityLower.includes('safe')) return <Shield className="w-4 h-4" />;
    return <Home className="w-4 h-4" />;
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'studio': return 'bg-blue-100 text-blue-800';
      case 'room': return 'bg-green-100 text-green-800';
      case 'apartment': return 'bg-purple-100 text-purple-800';
      case 'house': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to listings</span>
      </button>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="relative h-64 md:h-80">
          <img
            src={listing.images[0]}
            alt={listing.title}
            className="w-full h-full object-cover rounded-lg"
          />
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(listing.type)}`}>
              {listing.type.charAt(0).toUpperCase() + listing.type.slice(1)}
            </span>
          </div>
          <div className="absolute top-4 right-4 bg-white px-3 py-2 rounded-lg shadow-sm">
            <span className="text-lg font-bold text-gray-900">{listing.price}</span>
          </div>
        </div>
        {listing.images[1] && (
          <div className="relative h-64 md:h-80">
            <img
              src={listing.images[1]}
              alt={listing.title}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{listing.title}</h1>
            
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center space-x-2 text-gray-600">
                <MapPin className="w-5 h-5" />
                <span>{listing.location}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Calendar className="w-5 h-5" />
                <span>Posted {listing.postedDate}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Users className="w-5 h-5" />
                <span>{listing.university}</span>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-700 leading-relaxed">{listing.description}</p>
            </div>

            {/* Amenities */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Amenities</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {listing.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    {getAmenityIcon(amenity)}
                    <span className="text-sm text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Availability</h3>
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  listing.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {listing.available ? 'Available Now' : 'Not Available'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Contact Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
            
            {/* Host Info */}
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-medium">
                  {listing.postedBy.charAt(0)}
                </span>
              </div>
              <div>
                <p className="font-medium text-gray-900">{listing.postedBy}</p>
                <p className="text-sm text-gray-600">{listing.university}</p>
              </div>
            </div>

            {/* Contact Methods */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <Mail className="w-5 h-5 text-gray-600" />
                <span className="text-sm text-gray-700">{listing.contact}</span>
              </div>
            </div>

            {/* Contact Button */}
            <button className="w-full mt-4 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
              Contact Host
            </button>
          </div>

          {/* Safety Tips */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Shield className="w-5 h-5 text-yellow-600" />
              <h4 className="font-medium text-yellow-800">Safety Tips</h4>
            </div>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Always meet in person before committing</li>
              <li>• Verify the property exists</li>
              <li>• Don't send money upfront</li>
              <li>• Trust your instincts</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HousingDetails;
