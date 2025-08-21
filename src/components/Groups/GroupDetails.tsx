import React, { useState } from 'react';
import { ArrowLeft, Users, MapPin, GraduationCap, MessageCircle, Calendar, Settings, UserPlus, Heart, Share2, Send, X } from 'lucide-react';
import { Group } from '../../types';
import { useAuth } from '../../contexts/AuthContext';

interface GroupDetailsProps {
  group: Group;
  onBack: () => void;
}

const GroupDetails: React.FC<GroupDetailsProps> = ({ group, onBack }) => {
  const { user } = useAuth();
  const [hasJoined, setHasJoined] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactMessage, setContactMessage] = useState('');
  const [newPost, setNewPost] = useState('');
  const [posts, setPosts] = useState([
    {
      id: '1',
      user: group.members[0],
      content: 'Welcome everyone! Feel free to share housing tips and ask questions.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      likes: 5,
      replies: 2
    }
  ]);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'housing': return 'bg-blue-100 text-blue-800';
      case 'jobs': return 'bg-green-100 text-green-800';
      case 'study': return 'bg-purple-100 text-purple-800';
      case 'social': return 'bg-pink-100 text-pink-800';
      case 'support': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleJoinGroup = () => {
    if (!user) {
      alert('Please log in to join groups');
      return;
    }
    setHasJoined(true);
    alert('Successfully joined the group! You can now participate in discussions.');
  };

  const handleSave = () => {
    if (!user) {
      alert('Please log in to save groups');
      return;
    }
    setIsSaved(!isSaved);
    alert(isSaved ? 'Group removed from saved list' : 'Group saved successfully!');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: group.name,
        text: group.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleContactAdmin = () => {
    if (!user) {
      alert('Please log in to contact the admin');
      return;
    }
    setShowContactModal(true);
  };

  const submitContactMessage = () => {
    if (!contactMessage.trim()) {
      alert('Please enter a message');
      return;
    }
    
    const admin = group.members.find(member => member.id === group.createdBy);
    setShowContactModal(false);
    setContactMessage('');
    alert(`Message sent to ${admin?.name}! They will respond soon.`);
  };

  const handleStartDiscussion = () => {
    if (!user) {
      alert('Please log in to start discussions');
      return;
    }
    if (!hasJoined) {
      alert('Please join the group first to start discussions');
      return;
    }
    // Focus on the post textarea
    const textarea = document.getElementById('new-post-textarea');
    if (textarea) {
      textarea.focus();
    }
  };

  const handlePostSubmit = () => {
    if (!newPost.trim()) {
      alert('Please enter a message');
      return;
    }
    
    const post = {
      id: Date.now().toString(),
      user: user!,
      content: newPost,
      timestamp: new Date(),
      likes: 0,
      replies: 0
    };
    
    setPosts([post, ...posts]);
    setNewPost('');
    alert('Post shared successfully!');
  };

  // Mock recent activity data
  const recentActivity = [
    {
      id: '1',
      user: group.members[0],
      action: 'shared a housing listing',
      time: '2 hours ago',
      content: 'Found a great 2-bedroom apartment near campus!'
    },
    {
      id: '2',
      user: group.members[1] || group.members[0],
      action: 'asked a question',
      time: '5 hours ago',
      content: 'Anyone know about the best areas for international students?'
    },
    {
      id: '3',
      user: group.members[0],
      action: 'welcomed new members',
      time: '1 day ago',
      content: 'Welcome to our housing exchange group! Feel free to introduce yourselves.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Groups</span>
          </button>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleSave}
              className={`p-2 rounded-lg transition-colors ${
                isSaved ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={handleShare}
              className="p-2 bg-gray-100 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Group Header */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h1 className="text-2xl font-bold text-gray-900">{group.name}</h1>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(group.category)}`}>
                      {group.category.charAt(0).toUpperCase() + group.category.slice(1)}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{group.description}</p>
                  
                  {/* Group Stats */}
                  <div className="flex items-center space-x-6 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{group.members.length} member{group.members.length !== 1 ? 's' : ''}</span>
                    </div>
                    {group.university && (
                      <div className="flex items-center space-x-1">
                        <GraduationCap className="w-4 h-4" />
                        <span>{group.university}</span>
                      </div>
                    )}
                    {group.location && (
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{group.location}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Created {group.createdAt.toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Discussion Area */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Group Discussion</h2>
              
              {/* New Post Area - Only show if joined */}
              {hasJoined && (
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <div className="flex items-start space-x-3">
                    <img
                      src={user?.profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'}
                      alt={user?.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <textarea
                        id="new-post-textarea"
                        value={newPost}
                        onChange={(e) => setNewPost(e.target.value)}
                        placeholder="Share something with the group..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        rows={3}
                      />
                      <div className="flex justify-end mt-2">
                        <button 
                          onClick={handlePostSubmit}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center space-x-2"
                        >
                          <Send className="w-4 h-4" />
                          <span>Post</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Posts */}
              <div className="space-y-4">
                {posts.map((post) => (
                  <div key={post.id} className="flex items-start space-x-3 pb-4 border-b border-gray-100 last:border-b-0">
                    <img
                      src={post.user.profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'}
                      alt={post.user.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-gray-900">{post.user.name}</span>
                        <span className="text-sm text-gray-500">• {post.timestamp.toLocaleTimeString()}</span>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{post.content}</p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <button className="hover:text-blue-600 transition-colors">
                          👍 {post.likes} likes
                        </button>
                        <button className="hover:text-blue-600 transition-colors">
                          💬 {post.replies} replies
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* Recent Activity */}
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3 pb-4 border-b border-gray-100 last:border-b-0">
                    <img
                      src={activity.user.profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'}
                      alt={activity.user.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-gray-900">{activity.user.name}</span>
                        <span className="text-gray-600">{activity.action}</span>
                        <span className="text-sm text-gray-500">• {activity.time}</span>
                      </div>
                      <p className="text-gray-600 text-sm">{activity.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Group Guidelines */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Group Guidelines</h2>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>Be respectful and kind to all members</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>Keep posts relevant to the group's purpose</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>No spam or excessive self-promotion</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>Help others and share useful information</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>Report any inappropriate behavior to moderators</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Join Group */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Join This Group</h3>
              
              {hasJoined ? (
                <div className="text-center py-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="font-medium text-green-600 mb-1">You're now a member!</p>
                  <p className="text-sm text-gray-600 mb-4">Start participating in discussions</p>
                  <button 
                    onClick={handleStartDiscussion}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Start Discussion</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-gray-600">
                    Join {group.members.length} other students in this group
                  </p>
                  <button
                    onClick={handleJoinGroup}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center space-x-2"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Join Group</span>
                  </button>
                  <p className="text-xs text-gray-500 text-center">
                    Free to join • Instant access
                  </p>
                </div>
              )}
            </div>

            {/* Members */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Members ({group.members.length})</h3>
              <div className="space-y-3">
                {group.members.slice(0, 5).map((member) => (
                  <div key={member.id} className="flex items-center space-x-3">
                    <img
                      src={member.profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'}
                      alt={member.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{member.name}</p>
                      <p className="text-xs text-gray-600">{member.university}</p>
                    </div>
                    {member.id === group.createdBy && (
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Admin</span>
                    )}
                  </div>
                ))}
                {group.members.length > 5 && (
                  <button className="w-full text-sm text-blue-600 hover:text-blue-700 py-2">
                    View all {group.members.length} members
                  </button>
                )}
              </div>
            </div>

            {/* Group Admin */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Group Admin</h3>
              {(() => {
                const admin = group.members.find(member => member.id === group.createdBy);
                return admin ? (
                  <div className="flex items-center space-x-3">
                    <img
                      src={admin.profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=face'}
                      alt={admin.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-gray-900">{admin.name}</p>
                      <p className="text-sm text-gray-600">{admin.university}</p>
                      {admin.isVerified && (
                        <div className="flex items-center space-x-1 mt-1">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span className="text-xs text-green-600">Verified</span>
                        </div>
                      )}
                    </div>
                  </div>
                ) : null;
              })()}
              <button 
                onClick={handleContactAdmin}
                className="w-full mt-4 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-sm"
              >
                Contact Admin
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Admin Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Contact Admin</h3>
              <button
                onClick={() => setShowContactModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-gray-600 mb-4">
              Send a message to the group admin about any questions or concerns.
            </p>
            <textarea
              value={contactMessage}
              onChange={(e) => setContactMessage(e.target.value)}
              placeholder="What would you like to discuss with the admin?"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows={4}
            />
            <div className="flex space-x-3 mt-4">
              <button
                onClick={() => setShowContactModal(false)}
                className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={submitContactMessage}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GroupDetails;
