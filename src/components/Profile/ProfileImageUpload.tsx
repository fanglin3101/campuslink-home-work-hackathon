import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Camera, Upload, Loader2 } from 'lucide-react';

interface ProfileImageUploadProps {
  isEditing: boolean;
}

const ProfileImageUpload: React.FC<ProfileImageUploadProps> = ({ isEditing }) => {
  const { user, uploadProfileImage, updateProfile } = useAuth();
  const [isUploading, setIsUploading] = useState(false);

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !user) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5MB');
      return;
    }

    setIsUploading(true);
    try {
      const imageUrl = await uploadProfileImage(file);
      await updateProfile({ profileImage: imageUrl });
      alert('Profile image updated successfully!');
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Error uploading image. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const defaultImage = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face';

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative">
        <img
          src={user?.profileImage || defaultImage}
          alt={user?.name || 'Profile'}
          className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
        />
        
        {isEditing && (
          <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
            <label htmlFor="profile-image-upload" className="cursor-pointer">
              {isUploading ? (
                <Loader2 className="w-8 h-8 text-white animate-spin" />
              ) : (
                <Camera className="w-8 h-8 text-white" />
              )}
            </label>
            <input
              id="profile-image-upload"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              disabled={isUploading}
            />
          </div>
        )}
      </div>

      {isEditing && (
        <div className="text-center">
          <label
            htmlFor="profile-image-upload"
            className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Change Photo</span>
          </label>
          <p className="text-xs text-gray-500 mt-2">
            JPG, PNG or GIF. Max size 5MB.
          </p>
        </div>
      )}
    </div>
  );
};

export default ProfileImageUpload;
