import React, { useState } from 'react';
import { Users, MapPin, GraduationCap, MessageCircle, Calendar, Heart } from 'lucide-react';
import { Group } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import GroupDetails from './GroupDetails';

const GroupsList: React.FC = () => {
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [savedGroups, setSavedGroups] = useState<Set<string>>(new Set());

  // Mock data
  const groups: Group[] = [
    {
      id: '1',
      name: 'SNU Housing Exchange',
      description: 'Students helping students find housing near Seoul National University. Share sublets, find roommates, and get housing advice.',
      category: 'housing',
      university: 'Seoul National University',
      location: 'Gwanak-gu, Seoul',
      members: [
        {
          id: '1',
          name: 'Sarah Kim',
          email: 'sarah@snu.ac.kr',
          university: 'Seoul National University',
          contactNumber: '+82-10-1234-5678',
          profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
          isVerified: true,
          createdAt: new Date()
        },
        {
          id: '2',
          name: 'Mike Park',
          email: 'mike@snu.ac.kr',
          university: 'Seoul National University',
          contactNumber: '+82-10-2345-6789',
          profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
          isVerified: true,
          createdAt: new Date()
        }
      ],
      createdBy: '1',
      createdAt: new Date()
    },
    {
      id: '2',
      name: 'Hongdae Part-time Jobs',
      description: 'Find part-time work opportunities in the Hongdae area. Cafes, restaurants, retail, and more. Perfect for students.',
      category: 'jobs',
      location: 'Hongdae, Seoul',
      members: [
        {
          id: '3',
          name: 'Emma Wilson',
          email: 'emma@yonsei.ac.kr',
          university: 'Yonsei University',
          contactNumber: '+82-10-3456-7890',
          profileImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
          isVerified: true,
          createdAt: new Date()
        }
      ],
      createdBy: '3',
      createdAt: new Date()
    },
    {
      id: '3',
      name: 'International Students Support',
      description: 'A supportive community for international students in Korea. Share experiences, ask questions, and help each other navigate student life.',
      category: 'support',
      members: [
        {
          id: '4',
          name: 'David Kim',
          email: 'david@kaist.ac.kr',
          university: 'KAIST',
          contactNumber: '+82-10-4567-8901',
          profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
          isVerified: true,
          createdAt: new Date()
        }
      ],
      createdBy: '4',
      createdAt: new Date()
    },
    {
      id: '4',
      name: 'CS Study Group - KAIST',
      description: 'Computer Science students at KAIST studying together. Algorithm practice, project collaboration, and exam preparation.',
      category: 'study',
      university: 'KAIST',
      location: 'Daejeon',
      members: [
        {
          id: '5',
          name: 'Lisa Chen',
          email: 'lisa@kaist.ac.kr',
          university: 'KAIST',
          contactNumber: '+82-10-5678-9012',
          profileImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face',
          isVerified: true,
          createdAt: new Date()
        }
      ],
      createdBy: '5',
      createdAt: new Date()
    },
    {
      id: '5',
      name: 'Seoul Weekend Adventures',
      description: 'Explore Seoul together! Weekend trips, cultural events, food tours, and making friends. Open to all students in Seoul area.',
      category: 'social',
      location: 'Seoul',
      members: [
        {
          id: '6',
          name: 'Alex Johnson',
          email: 'alex@snu.ac.kr',
          university: 'Seoul National University',
          contactNumber: '+82-10-6789-0123',
          profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',
          isVerified: true,
          createdAt: new Date()
        }
      ],
      createdBy: '6',
      createdAt: new Date()
    }
  ];

  const categories = [
    { id: 'all', label: 'All Groups', icon: Users },
    { id: 'housing', label: 'Housing', icon: MapPin },
    { id: 'jobs', label: 'Jobs', icon: MessageCircle },
    { id: 'study', label: 'Study', icon: GraduationCap },
    { id: 'social', label: 'Social', icon: Calendar },
    { id: 'support', label: 'Support', icon: Users }
  ];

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

  const filteredGroups = activeCategory === 'all' 
    ? groups 
    : groups.filter(group => group.category === activeCategory);

  const handleViewGroup = (group: Group) => {
    setSelectedGroup(group);
  };

  const handleBackToList = () => {
    setSelectedGroup(null);
  };

  const handleSaveGroup = (groupId: string, event: React.MouseEvent) => {
    event.stopPropagation(); // Prevent triggering the card click
    
    if (!user) {
      alert('Please log in to save groups');
      return;
    }

    const newSavedGroups = new Set(savedGroups);
    if (savedGroups.has(groupId)) {
      newSavedGroups.delete(groupId);
      alert('Group removed from saved items');
    } else {
      newSavedGroups.add(groupId);
      alert('Group saved successfully!');
    }
    setSavedGroups(newSavedGroups);
  };

  // Show details view if a group is selected
  if (selectedGroup) {
    return <GroupDetails group={selectedGroup} onBack={handleBackToList} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Groups</h1>
        <p className="text-gray-600 mt-2">Connect with students who share your interests</p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{category.label}</span>
            </button>
          );
        })}
      </div>

      {/* Groups Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGroups.map((group) => (
          <div key={group.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200 relative">
            {/* Save Button */}
            <button
              onClick={(e) => handleSaveGroup(group.id, e)}
              className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
                savedGroups.has(group.id)
                  ? 'bg-red-100 text-red-600 hover:bg-red-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Heart className={`w-4 h-4 ${savedGroups.has(group.id) ? 'fill-current' : ''}`} />
            </button>

            {/* Header */}
            <div className="flex items-start justify-between mb-4 pr-8">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{group.name}</h3>
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(group.category)}`}>
                  {group.category.charAt(0).toUpperCase() + group.category.slice(1)}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm mb-4 line-clamp-3">{group.description}</p>

            {/* Details */}
            <div className="space-y-2 mb-4">
              {group.university && (
                <div className="flex items-center text-sm text-gray-600">
                  <GraduationCap className="w-4 h-4 mr-2" />
                  <span>{group.university}</span>
                </div>
              )}
              {group.location && (
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{group.location}</span>
                </div>
              )}
              <div className="flex items-center text-sm text-gray-600">
                <Users className="w-4 h-4 mr-2" />
                <span>{group.members.length} member{group.members.length !== 1 ? 's' : ''}</span>
              </div>
            </div>

            {/* Members Preview */}
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex -space-x-2">
                {group.members.slice(0, 4).map((member) => (
                  <img
                    key={member.id}
                    src={member.profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'}
                    alt={member.name}
                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  />
                ))}
                {group.members.length > 4 && (
                  <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center">
                    <span className="text-xs text-gray-600">+{group.members.length - 4}</span>
                  </div>
                )}
              </div>
              <span className="text-sm text-gray-600">
                {group.members.slice(0, 2).map(m => m.name.split(' ')[0]).join(', ')}
                {group.members.length > 2 && ` and ${group.members.length - 2} others`}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2">
              <button 
                onClick={() => handleViewGroup(group)}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 text-sm"
              >
                View Group
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredGroups.length === 0 && (
        <div className="text-center py-12">
          <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No groups found</h3>
          <p className="text-gray-600">Try selecting a different category to see available groups.</p>
        </div>
      )}
    </div>
  );
};

export default GroupsList;
