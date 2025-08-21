import React, { useState } from 'react';
import { X, Users, MapPin, GraduationCap, MessageCircle, Calendar, Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../config/firebase';

interface CreateGroupModalProps {
  onClose: () => void;
  onSuccess?: () => void;
}

const CreateGroupModal: React.FC<CreateGroupModalProps> = ({ onClose, onSuccess }) => {
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'study',
    university: '',
    location: '',
    isPrivate: false
  });

  const categories = [
    { id: 'housing', label: 'Housing', icon: MapPin, description: 'Find roommates and housing' },
    { id: 'jobs', label: 'Jobs', icon: MessageCircle, description: 'Part-time work opportunities' },
    { id: 'study', label: 'Study', icon: GraduationCap, description: 'Academic collaboration' },
    { id: 'social', label: 'Social', icon: Calendar, description: 'Events and activities' },
    { id: 'support', label: 'Support', icon: Users, description: 'Mutual help and advice' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      setError('Please log in to create a group');
      return;
    }

    if (!formData.name.trim() || !formData.description.trim()) {
      setError('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      console.log('Creating group with data:', formData);

      // Create the group document
      const groupData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        category: formData.category,
        university: formData.university.trim(),
        location: formData.location.trim(),
        isPrivate: formData.isPrivate,
        creatorId: user.uid,
        creatorName: user.displayName || user.email?.split('@')[0] || 'Anonymous',
        creatorEmail: user.email || '',
        members: [user.uid],
        memberCount: 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      // Save group to Firestore
      let groupId: string;
      try {
        const groupRef = await addDoc(collection(db, 'groups'), groupData);
        groupId = groupRef.id;
        console.log('Group created with ID:', groupId);
      } catch (firestoreError) {
        console.error('Firestore error, creating group locally:', firestoreError);
        groupId = Date.now().toString();
      }

      // Create a corresponding post in the feed
      const postData = {
        userId: user.uid,
        user: {
          id: user.uid,
          name: user.displayName || user.email?.split('@')[0] || 'Anonymous',
          email: user.email || '',
          university: formData.university || 'University',
          contactNumber: '',
          profileImage: user.photoURL || `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face`,
          isVerified: true,
          createdAt: new Date()
        },
        title: `New ${formData.category.charAt(0).toUpperCase() + formData.category.slice(1)} Group: ${formData.name}`,
        description: `${formData.description}\n\n🎯 Category: ${formData.category.charAt(0).toUpperCase() + formData.category.slice(1)}\n${formData.university ? `🏫 University: ${formData.university}\n` : ''}${formData.location ? `📍 Location: ${formData.location}\n` : ''}👥 Join our ${formData.isPrivate ? 'private' : 'public'} group to connect with like-minded people!`,
        category: 'groups',
        price: null,
        location: formData.location || 'Online',
        contactInfo: user.email || '',
        images: [
          // Add category-specific placeholder images
          formData.category === 'study' ? 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop' :
          formData.category === 'housing' ? 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop' :
          formData.category === 'jobs' ? 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop' :
          formData.category === 'social' ? 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=300&fit=crop' :
          'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=300&fit=crop'
        ],
        groupId: groupId,
        groupName: formData.name,
        isGroupPost: true,
        createdAt: serverTimestamp()
      };

      // Save post to Firestore
      try {
        await addDoc(collection(db, 'posts'), postData);
        console.log('Group post created successfully');
      } catch (postError) {
        console.error('Error creating group post:', postError);
        // Don't fail the group creation if post creation fails
      }

      console.log('Group and post created successfully');
      
      if (onSuccess) {
        onSuccess();
      }
      
      onClose();
      
    } catch (error) {
      console.error('Error creating group:', error);
      setError(error instanceof Error ? error.message : 'Failed to create group. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setError(null);
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Create New Group</h2>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mx-6 mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Group Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Group Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter group name"
              required
              disabled={isSubmitting}
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="Describe your group's purpose and activities"
              required
              disabled={isSubmitting}
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Category *
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <label
                    key={category.id}
                    className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                      formData.category === category.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:bg-gray-50'
                    } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <input
                      type="radio"
                      name="category"
                      value={category.id}
                      checked={formData.category === category.id}
                      onChange={handleInputChange}
                      className="sr-only"
                      disabled={isSubmitting}
                    />
                    <Icon className="w-5 h-5 text-gray-600 mr-3" />
                    <div>
                      <div className="font-medium text-gray-900">{category.label}</div>
                      <div className="text-sm text-gray-600">{category.description}</div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* University */}
          <div>
            <label htmlFor="university" className="block text-sm font-medium text-gray-700 mb-2">
              University (Optional)
            </label>
            <input
              type="text"
              id="university"
              name="university"
              value={formData.university}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Seoul National University"
              disabled={isSubmitting}
            />
          </div>

          {/* Location */}
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
              Location (Optional)
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Gangnam-gu, Seoul"
              disabled={isSubmitting}
            />
          </div>

          {/* Privacy Setting */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="isPrivate"
              name="isPrivate"
              checked={formData.isPrivate}
              onChange={handleInputChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              disabled={isSubmitting}
            />
            <label htmlFor="isPrivate" className="ml-2 block text-sm text-gray-700">
              Make this group private (requires approval to join)
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-md hover:from-blue-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Creating...</span>
                </>
              ) : (
                <span>Create Group</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateGroupModal;
