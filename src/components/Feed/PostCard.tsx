import React from 'react';
import { MapPin, Calendar, User, Eye, MessageCircle } from 'lucide-react';
import { Post } from '../../types';

interface PostCardProps {
  post: Post;
  onViewDetails?: (post: Post) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onViewDetails }) => {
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

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
      return `${diffInMinutes} min ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours} hour${diffInHours !== 1 ? 's' : ''} ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays} day${diffInDays !== 1 ? 's' : ''} ago`;
    }
  };

  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(post);
    }
  };

  const handleContactOwner = (e: React.MouseEvent) => {
    e.stopPropagation();
    alert(`Contact ${post.user.name} at: ${post.contactInfo}`);
  };

  return (
    <div 
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200 cursor-pointer"
      onClick={handleViewDetails}
    >
      {/* Image */}
      {post.images && post.images.length > 0 && (
        <div className="aspect-video w-full overflow-hidden">
          <img
            src={post.images[0]}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(post.category)}`}>
            {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
          </span>
          <div className="flex items-center text-gray-500 text-xs">
            <Calendar className="w-3 h-3 mr-1" />
            {formatDate(post.createdAt)}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {post.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-3 line-clamp-3">
          {post.description}
        </p>

        {/* Location and Price */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
            <span className="truncate">{post.location}</span>
          </div>
          {post.price && (
            <div className="text-lg font-bold text-blue-600">
              {formatPrice(post.price, post.category)}
            </div>
          )}
        </div>

        {/* User Info */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center space-x-2">
            <img
              src={post.user.profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'}
              alt={post.user.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-medium text-gray-900">{post.user.name}</p>
              <p className="text-xs text-gray-500">{post.user.university}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleViewDetails}
              className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm"
            >
              <Eye className="w-4 h-4" />
              <span>View</span>
            </button>
            <button
              onClick={handleContactOwner}
              className="flex items-center space-x-1 text-green-600 hover:text-green-700 text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contact</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
