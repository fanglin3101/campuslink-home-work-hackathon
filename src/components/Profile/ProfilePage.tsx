import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import ProfileImageUpload from './ProfileImageUpload';
import PersonalInfoForm from './PersonalInfoForm';
import { User, Settings, Camera, Save, X, Mail, Calendar, MapPin, GraduationCap, Loader2 } from 'lucide-react';

const ProfilePage: React.FC = () => {
  const { user, loading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);

  useEffect(() => {
    // Add a small delay to ensure user data is fully loaded
    const timer = setTimeout(() => {
      setProfileLoading(false);
    }, 100);

    return () => clearTimeout(timer);
  }, [user]);

  // Show loading state while authentication or profile is loading
  if (loading || profileLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin h-8 w-8 text-blue-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading Profile...</h2>
          <p className="text-gray-600">Please wait while we load your profile information.</p>
        </div>
      </div>
    );
  }

  // Show error state if no user after loading
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <X className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Profile Not Found</h2>
          <p className="text-gray-600 mb-4">We couldn't load your profile information. Please try refreshing the page or logging in again.</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Refresh Page
          </button>
        </div>
      </div>
    );
  }

  // Calculate profile completion percentage
  const calculateProfileCompletion = () => {
    const fields = [
      user.name || user.displayName,
      user.university,
      user.major,
      user.bio,
      user.profileImage || user.photoURL
    ];
    const completedFields = fields.filter(field => field && field.trim()).length;
    return Math.round((completedFields / fields.length) * 100);
  };

  // Calculate days active
  const calculateDaysActive = () => {
    const createdAt = user.createdAt || user.metadata?.creationTime;
    if (!createdAt) return 0;
    
    const createdDate = createdAt instanceof Date ? createdAt : new Date(createdAt);
    return Math.floor((new Date().getTime() - createdDate.getTime()) / (1000 * 60 * 60 * 24));
  };

  // Get user display name
  const getUserDisplayName = () => {
    return user.displayName || user.name || user.email?.split('@')[0] || 'User';
  };

  // Get user email
  const getUserEmail = () => {
    return user.email || 'No email provided';
  };

  // Get user creation date
  const getUserCreationDate = () => {
    const createdAt = user.createdAt || user.metadata?.creationTime;
    if (!createdAt) return 'Unknown';
    
    const createdDate = createdAt instanceof Date ? createdAt : new Date(createdAt);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(createdDate);
  };

  // Get user verification status
  const isUserVerified = () => {
    return user.emailVerified || user.isVerified || false;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
                <p className="text-gray-600">Manage your personal information and preferences</p>
              </div>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isEditing
                  ? 'bg-gray-600 text-white hover:bg-gray-700'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isEditing ? (
                <>
                  <X className="w-4 h-4" />
                  <span>Cancel</span>
                </>
              ) : (
                <>
                  <Settings className="w-4 h-4" />
                  <span>Edit Profile</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Image Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <Camera className="w-5 h-5" />
                <span>Profile Picture</span>
              </h2>
              <ProfileImageUpload isEditing={isEditing} />
            </div>

            {/* Account Info */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>Account Information</span>
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div className="flex-1">
                    <label className="text-sm font-medium text-gray-500">Email Address</label>
                    <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg mt-1 break-all">
                      {getUserEmail()}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 mt-0.5 flex items-center justify-center">
                    <div className={`w-3 h-3 rounded-full ${isUserVerified() ? 'bg-green-500' : 'bg-yellow-500'}`} />
                  </div>
                  <div className="flex-1">
                    <label className="text-sm font-medium text-gray-500">Account Status</label>
                    <div className="mt-1">
                      <span className={`text-sm font-medium ${isUserVerified() ? 'text-green-700' : 'text-yellow-700'}`}>
                        {isUserVerified() ? 'Verified Account' : 'Pending Verification'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div className="flex-1">
                    <label className="text-sm font-medium text-gray-500">Member Since</label>
                    <p className="text-gray-900 mt-1">
                      {getUserCreationDate()}
                    </p>
                  </div>
                </div>

                {(user.university || user.school) && (
                  <div className="flex items-start space-x-3">
                    <GraduationCap className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div className="flex-1">
                      <label className="text-sm font-medium text-gray-500">University</label>
                      <p className="text-gray-900 mt-1">{user.university || user.school}</p>
                    </div>
                  </div>
                )}

                {user.location && (
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div className="flex-1">
                      <label className="text-sm font-medium text-gray-500">Location</label>
                      <p className="text-gray-900 mt-1">{user.location}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Personal Information Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>Personal Information</span>
              </h2>
              <PersonalInfoForm isEditing={isEditing} onSave={() => setIsEditing(false)} />
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Profile Complete</h3>
            <p className="text-2xl font-bold text-blue-600 mt-1">
              {calculateProfileCompletion()}%
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Days Active</h3>
            <p className="text-2xl font-bold text-green-600 mt-1">
              {calculateDaysActive()}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Settings className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Account Type</h3>
            <p className="text-lg font-semibold text-purple-600 mt-1">
              {isUserVerified() ? 'Verified Student' : 'Standard'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
