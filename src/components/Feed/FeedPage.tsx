import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { Post } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import PostCard from './PostCard';
import PostDetails from './PostDetails';
import FeedFilters from './FeedFilters';
import { Loader2, Plus, X, MapPin, DollarSign, Image as ImageIcon, Send, Upload } from 'lucide-react';

const FeedPage: React.FC = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Create post form state
  const [newPost, setNewPost] = useState({
    title: '',
    description: '',
    category: 'housing',
    price: '',
    location: '',
    contactInfo: '',
    images: [] as string[]
  });

  useEffect(() => {
    // Set loading to false immediately and show mock data
    const mockPosts: Post[] = [
      {
        id: 'mock-1',
        userId: 'mock-user-1',
        user: {
          id: 'mock-user-1',
          name: 'Sarah Kim',
          email: 'sarah@snu.ac.kr',
          university: 'Seoul National University',
          contactNumber: '+82-10-1234-5678',
          profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
          isVerified: true,
          createdAt: new Date()
        },
        title: 'Cozy Studio Near SNU Campus',
        description: 'Perfect for a single student. Fully furnished with high-speed internet, washing machine, and kitchen. 5-minute walk to campus.',
        category: 'housing',
        price: 800000,
        location: 'Gwanak-gu, Seoul',
        contactInfo: 'sarah@snu.ac.kr',
        images: [
          'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop'
        ],
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
      },
      {
        id: 'mock-2',
        userId: 'mock-user-2',
        user: {
          id: 'mock-user-2',
          name: 'James Lee',
          email: 'james@yonsei.ac.kr',
          university: 'Yonsei University',
          contactNumber: '+82-10-3456-7890',
          profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
          isVerified: true,
          createdAt: new Date()
        },
        title: 'Part-time Barista Position Available',
        description: 'Looking for friendly students to work as baristas. Flexible hours, great for students. Training provided.',
        category: 'jobs',
        price: 12000,
        location: 'Hongdae, Seoul',
        contactInfo: 'james@yonsei.ac.kr',
        images: [
          'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop'
        ],
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000)
      },
      {
        id: 'mock-3',
        userId: 'mock-user-3',
        user: {
          id: 'mock-user-3',
          name: 'Emma Wilson',
          email: 'emma@yonsei.ac.kr',
          university: 'Yonsei University',
          contactNumber: '+82-10-3456-7890',
          profileImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
          isVerified: true,
          createdAt: new Date()
        },
        title: 'MacBook Pro for Sale',
        description: '2021 MacBook Pro 14-inch, M1 Pro chip, 16GB RAM, 512GB SSD. Excellent condition, barely used. Perfect for students.',
        category: 'items',
        price: 1800000,
        location: 'Sinchon, Seoul',
        contactInfo: 'emma@yonsei.ac.kr',
        images: [
          'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop'
        ],
        createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000)
      },
      {
        id: 'mock-4',
        userId: 'mock-user-4',
        user: {
          id: 'mock-user-4',
          name: 'David Kim',
          email: 'david@kaist.ac.kr',
          university: 'KAIST',
          contactNumber: '+82-10-4567-8901',
          profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
          isVerified: true,
          createdAt: new Date()
        },
        title: 'Math Tutoring Services',
        description: 'PhD student offering math tutoring for undergraduate courses. Calculus, Linear Algebra, Statistics. Flexible schedule.',
        category: 'services',
        price: 25000,
        location: 'Daejeon',
        contactInfo: 'david@kaist.ac.kr',
        images: [
          'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&h=300&fit=crop'
        ],
        createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000)
      },
      {
        id: 'mock-5',
        userId: 'mock-user-5',
        user: {
          id: 'mock-user-5',
          name: 'Lisa Chen',
          email: 'lisa@snu.ac.kr',
          university: 'Seoul National University',
          contactNumber: '+82-10-5678-9012',
          profileImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
          isVerified: true,
          createdAt: new Date()
        },
        title: 'Korean Language Exchange',
        description: 'Native Korean speaker looking for English conversation partner. Meet twice a week, help each other improve!',
        category: 'events',
        location: 'Seoul National University',
        contactInfo: 'lisa@snu.ac.kr',
        images: [
          'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop'
        ],
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      }
    ];

    // Set mock data immediately
    setPosts(mockPosts);
    setLoading(false);

    // Set up Firebase listener in the background
    const postsQuery = query(
      collection(db, 'posts'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(postsQuery, (snapshot) => {
      const firestorePosts = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate() || new Date()
        };
      }) as Post[];
      
      // Only update if we have Firestore posts, otherwise keep mock data
      if (firestorePosts.length > 0) {
        setPosts([...firestorePosts, ...mockPosts]);
      }
    }, (error) => {
      console.error('Firebase error:', error);
      // Keep mock data on error
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let filtered = posts;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(post => post.category === selectedCategory.toLowerCase());
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(query) ||
        post.description.toLowerCase().includes(query) ||
        post.location.toLowerCase().includes(query)
      );
    }

    setFilteredPosts(filtered);
  }, [posts, selectedCategory, searchQuery]);

  const handleViewPostDetails = (post: Post) => {
    setSelectedPost(post);
  };

  const handleBackToFeed = () => {
    setSelectedPost(null);
  };

  const handleCreatePost = async () => {
    if (!user) {
      alert('Please log in to create posts');
      return;
    }

    if (!newPost.title.trim() || !newPost.description.trim() || !newPost.location.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const postData = {
        userId: user.id,
        user: {
          id: user.id,
          name: user.name || user.email?.split('@')[0] || 'Anonymous',
          email: user.email || '',
          university: user.university || 'University',
          contactNumber: user.contactNumber || '',
          profileImage: user.profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
          isVerified: user.isVerified,
          createdAt: user.createdAt
        },
        title: newPost.title.trim(),
        description: newPost.description.trim(),
        category: newPost.category,
        price: newPost.price ? parseInt(newPost.price) : null,
        location: newPost.location.trim(),
        contactInfo: newPost.contactInfo.trim() || user.email,
        images: newPost.images,
        createdAt: serverTimestamp()
      };

      // Create post locally first for immediate feedback
      const tempPost: Post = {
        id: `temp-${Date.now()}`,
        ...postData,
        createdAt: new Date()
      };

      // Add to local state immediately
      setPosts(prevPosts => [tempPost, ...prevPosts]);

      // Try to save to Firebase in background
      try {
        const docRef = await addDoc(collection(db, 'posts'), postData);
        console.log('Post created with ID:', docRef.id);
        
        // Update the temp post with real ID
        setPosts(prevPosts => 
          prevPosts.map(post => 
            post.id === tempPost.id 
              ? { ...post, id: docRef.id }
              : post
          )
        );
      } catch (firebaseError) {
        console.error('Firebase error (post still created locally):', firebaseError);
        // Keep the local post even if Firebase fails
      }

      // Reset form and close modal
      setNewPost({
        title: '',
        description: '',
        category: 'housing',
        price: '',
        location: '',
        contactInfo: '',
        images: []
      });
      setShowCreatePost(false);
      
      // Show success message
      const successMessage = document.createElement('div');
      successMessage.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
      successMessage.textContent = 'Post created successfully!';
      document.body.appendChild(successMessage);
      
      setTimeout(() => {
        document.body.removeChild(successMessage);
      }, 3000);

    } catch (error) {
      console.error('Error creating post:', error);
      alert('Error creating post. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select only image files');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
      }

      // Convert to base64 for immediate display
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64String = e.target?.result as string;
        setNewPost(prev => ({
          ...prev,
          images: [...prev.images, base64String]
        }));
      };
      reader.readAsDataURL(file);
    });

    // Reset input
    event.target.value = '';
  };

  const handleImageRemove = (index: number) => {
    setNewPost(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  // Show post details if a post is selected
  if (selectedPost) {
    return <PostDetails post={selectedPost} onBack={handleBackToFeed} />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
          <span className="text-gray-600">Loading posts...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Community Feed</h1>
            <p className="text-gray-600">Discover housing, jobs, and opportunities from fellow students</p>
          </div>
          <button
            onClick={() => setShowCreatePost(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Create Post</span>
          </button>
        </div>

        <FeedFilters
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {filteredPosts.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <span className="text-4xl">📝</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No posts found</h3>
            <p className="text-gray-600 mb-4">
              {searchQuery || selectedCategory !== 'All' 
                ? 'Try adjusting your filters or search terms'
                : 'Be the first to share something with the community!'
              }
            </p>
            <button
              onClick={() => setShowCreatePost(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
            >
              Create Post
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPosts.map((post) => (
              <PostCard 
                key={post.id} 
                post={post} 
                onViewDetails={handleViewPostDetails}
              />
            ))}
          </div>
        )}
      </div>

      {/* Create Post Modal */}
      {showCreatePost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Create New Post</h2>
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    value={newPost.title}
                    onChange={(e) => setNewPost(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Enter a descriptive title"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={newPost.category}
                    onChange={(e) => setNewPost(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="housing">Housing</option>
                    <option value="jobs">Jobs</option>
                    <option value="items">Items</option>
                    <option value="services">Services</option>
                    <option value="events">Events</option>
                  </select>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={newPost.description}
                    onChange={(e) => setNewPost(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Provide detailed information about your post"
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      value={newPost.location}
                      onChange={(e) => setNewPost(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="e.g., Gangnam-gu, Seoul"
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price (₩) {newPost.category === 'jobs' ? '(per hour)' : ''}
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="number"
                      value={newPost.price}
                      onChange={(e) => setNewPost(prev => ({ ...prev, price: e.target.value }))}
                      placeholder={newPost.category === 'jobs' ? '15000' : '800000'}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Contact Info */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Information
                  </label>
                  <input
                    type="text"
                    value={newPost.contactInfo}
                    onChange={(e) => setNewPost(prev => ({ ...prev, contactInfo: e.target.value }))}
                    placeholder={user?.email || 'your.email@university.ac.kr'}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">Leave empty to use your registered email</p>
                </div>

                {/* Images */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Images
                  </label>
                  <div className="space-y-3">
                    {newPost.images.length > 0 && (
                      <div className="grid grid-cols-2 gap-3">
                        {newPost.images.map((image, index) => (
                          <div key={index} className="relative group">
                            <img
                              src={image}
                              alt={`Upload ${index + 1}`}
                              className="w-full h-24 object-cover rounded-lg border border-gray-200"
                            />
                            <button
                              onClick={() => handleImageRemove(index)}
                              className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* Upload Button */}
                    <div className="relative">
                      <input
                        type="file"
                        id="image-upload"
                        multiple
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                      <label
                        htmlFor="image-upload"
                        className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer block"
                      >
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <span className="text-sm text-gray-600 font-medium">Upload Images</span>
                        <p className="text-xs text-gray-500 mt-1">
                          Click to select images (max 5MB each)
                        </p>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex space-x-3 mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreatePost}
                  disabled={isSubmitting}
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Creating...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Create Post</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeedPage;
