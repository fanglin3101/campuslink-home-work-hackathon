import React, { useState } from 'react';
import { Post } from '../../types';
import { ArrowLeft, MapPin, Calendar, User, Star, MessageCircle, Phone, Mail, DollarSign, Eye, Heart } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface PostDetailsProps {
  post: Post;
  onBack: () => void;
}

const PostDetails: React.FC<PostDetailsProps> = ({ post, onBack }) => {
  const { user } = useAuth();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const formatPrice = (price: number | null, category: string) => {
    if (!price) return null;
    
    const formatted = new Intl.NumberFormat('ko-KR').format(price);
    
    switch (category) {
      case 'jobs':
        return `₩${formatted}/hour`;
      case 'housing':
        return `₩${formatted}/month`;
      default:
        return `₩${formatted}`;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'housing':
        return 'bg-blue-100 text-blue-800';
      case 'jobs':
        return 'bg-green-100 text-green-800';
      case 'items':
        return 'bg-purple-100 text-purple-800';
      case 'services':
        return 'bg-orange-100 text-orange-800';
      case 'events':
        return 'bg-pink-100 text-pink-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleContactOwner = () => {
    if (!user) {
      alert('Please log in to contact the owner');
      return;
    }
    alert(`Contact ${post.user.name} at: ${post.contactInfo}`);
  };

  const handleSavePost = () => {
    if (!user) {
      alert('Please log in to save posts');
      return;
    }
    setIsSaved(!isSaved);
    alert(isSaved ? 'Post removed from saved items' : 'Post saved successfully!');
  };

  const nextImage = () => {
    if (post.images && post.images.length > 1) {
      setCurrentImageIndex((prev) => (prev + 1) % post.images.length);
    }
  };

  const prevImage = () => {
    if (post.images && post.images.length > 1) {
      setCurrentImageIndex((prev) => (prev - 1 + post.images.length) % post.images.length);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Feed
          </button>
        </div>

        {/* Post Content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
          {/* Image Gallery */}
          {post.images && post.images.length > 0 && (
            <div className="relative aspect-video w-full overflow-hidden">
              <img
                src={post.images[currentImageIndex]}
                alt={post.title}
                className="w-full h-full object-cover"
              />
              {post.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
                  >
                    ←
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
                  >
                    →
                  </button>
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {post.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          <div className="p-8">
            <div className="flex items-center justify-between mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(post.category)}`}>
                {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
              </span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleSavePost}
                  className={`p-2 rounded-full transition-colors ${
                    isSaved
                      ? 'bg-red-100 text-red-600 hover:bg-red-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                </button>
                <div className="flex items-center text-gray-500 text-sm">
                  <Calendar className="w-4 h-4 mr-1" />
                  {formatDate(post.createdAt)}
                </div>
              </div>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">{post.title}</h1>

            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center text-gray-600">
                <MapPin className="w-5 h-5 mr-2" />
                <span className="text-lg">{post.location}</span>
              </div>
              {post.price && (
                <div className="text-2xl font-bold text-blue-600">
                  {formatPrice(post.price, post.category)}
                </div>
              )}
            </div>

            <div className="prose max-w-none mb-8">
              <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-wrap">
                {post.description}
              </p>
            </div>

            {/* Owner Info & Actions */}
            <div className="flex items-center justify-between pt-6 border-t border-gray-200">
              <div className="flex items-center space-x-4">
                <img
                  src={post.user.profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face'}
                  alt={post.user.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">{post.user.name}</h3>
                  <p className="text-sm text-gray-600">{post.user.university}</p>
                  <div className="flex items-center mt-1">
                    {post.user.isVerified && (
                      <div className="flex items-center text-green-600 text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                        <span>Verified Student</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleContactOwner}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Contact Owner</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h2>
          <div className="space-y-3">
            <div className="flex items-center text-gray-700">
              <Mail className="w-5 h-5 mr-3 text-gray-400" />
              <span>{post.contactInfo}</span>
            </div>
            {post.user.contactNumber && (
              <div className="flex items-center text-gray-700">
                <Phone className="w-5 h-5 mr-3 text-gray-400" />
                <span>{post.user.contactNumber}</span>
              </div>
            )}
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-medium text-blue-900 mb-2">Safety Tips</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Always meet in public places for initial meetings</li>
              <li>• Verify the person's student status before proceeding</li>
              <li>• Trust your instincts and report suspicious activity</li>
              <li>• For housing, always visit the property before making payments</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetails;
