import React, { useState, useEffect } from 'react';
import { Search, MessageCircle, Phone, Video, MoreHorizontal, Send } from 'lucide-react';

interface Chat {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  isOnline: boolean;
  university: string;
  messages: Message[];
}

interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  isOwn: boolean;
}

const ChatList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedChat, setSelectedChat] = useState<string | null>('1');
  const [newMessage, setNewMessage] = useState('');

  // Initialize chats from localStorage or use default data
  const getInitialChats = (): Chat[] => {
    const savedChats = localStorage.getItem('campuslink_chats');
    if (savedChats) {
      return JSON.parse(savedChats);
    }
    
    // Default chat data
    return [
      {
        id: '1',
        name: 'Sarah Kim',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face',
        lastMessage: 'Hi! Is the room still available?',
        timestamp: '2 min ago',
        unreadCount: 2,
        isOnline: true,
        university: 'Seoul National University',
        messages: [
          {
            id: '1',
            senderId: '2',
            content: 'Hi! I saw your housing listing. Is the room still available?',
            timestamp: '10:30 AM',
            isOwn: false
          },
          {
            id: '2',
            senderId: '1',
            content: 'Yes, it\'s still available! Would you like to schedule a viewing?',
            timestamp: '10:32 AM',
            isOwn: true
          },
          {
            id: '3',
            senderId: '2',
            content: 'That would be great! I\'m free this weekend. What time works for you?',
            timestamp: '10:35 AM',
            isOwn: false
          },
          {
            id: '4',
            senderId: '1',
            content: 'How about Saturday at 2 PM? I can show you around the neighborhood too.',
            timestamp: '10:37 AM',
            isOwn: true
          },
          {
            id: '5',
            senderId: '2',
            content: 'Perfect! Could you send me the exact address?',
            timestamp: '10:40 AM',
            isOwn: false
          }
        ]
      },
      {
        id: '2',
        name: 'Coffee Bean Cafe',
        avatar: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=50&h=50&fit=crop',
        lastMessage: 'Thanks for your application! When can you start?',
        timestamp: '1 hour ago',
        unreadCount: 1,
        isOnline: false,
        university: 'Business',
        messages: [
          {
            id: '1',
            senderId: '1',
            content: 'Hi! I\'m interested in the barista position you posted.',
            timestamp: '9:15 AM',
            isOwn: true
          },
          {
            id: '2',
            senderId: '3',
            content: 'Great! Do you have any previous experience in coffee shops?',
            timestamp: '9:20 AM',
            isOwn: false
          },
          {
            id: '3',
            senderId: '1',
            content: 'Yes, I worked at a cafe near my campus for 6 months last year.',
            timestamp: '9:22 AM',
            isOwn: true
          },
          {
            id: '4',
            senderId: '3',
            content: 'Perfect! We\'re looking for someone with experience. When can you start?',
            timestamp: '9:25 AM',
            isOwn: false
          }
        ]
      },
      {
        id: '3',
        name: 'Mike Park',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
        lastMessage: 'The apartment tour went great!',
        timestamp: '3 hours ago',
        unreadCount: 0,
        isOnline: true,
        university: 'Yonsei University',
        messages: [
          {
            id: '1',
            senderId: '4',
            content: 'Hey! Thanks for showing me the apartment yesterday.',
            timestamp: '2:30 PM',
            isOwn: false
          },
          {
            id: '2',
            senderId: '1',
            content: 'No problem! What did you think of the place?',
            timestamp: '2:35 PM',
            isOwn: true
          },
          {
            id: '3',
            senderId: '4',
            content: 'I really liked it! The location is perfect for my commute to university.',
            timestamp: '2:40 PM',
            isOwn: false
          },
          {
            id: '4',
            senderId: '1',
            content: 'That\'s great to hear! Are you interested in moving forward?',
            timestamp: '2:42 PM',
            isOwn: true
          },
          {
            id: '5',
            senderId: '4',
            content: 'Yes, definitely! What are the next steps?',
            timestamp: '2:45 PM',
            isOwn: false
          }
        ]
      },
      {
        id: '4',
        name: 'Emma Wilson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face',
        lastMessage: 'Do you want to be study buddies?',
        timestamp: '1 day ago',
        unreadCount: 0,
        isOnline: false,
        university: 'KAIST',
        messages: [
          {
            id: '1',
            senderId: '5',
            content: 'Hi! I saw you\'re also taking Advanced Algorithms this semester.',
            timestamp: 'Yesterday 3:00 PM',
            isOwn: false
          },
          {
            id: '2',
            senderId: '1',
            content: 'Yes! It\'s quite challenging. Are you finding it difficult too?',
            timestamp: 'Yesterday 3:05 PM',
            isOwn: true
          },
          {
            id: '3',
            senderId: '5',
            content: 'Definitely! I was wondering if you\'d like to form a study group?',
            timestamp: 'Yesterday 3:10 PM',
            isOwn: false
          },
          {
            id: '4',
            senderId: '1',
            content: 'That sounds like a great idea! When would you like to meet?',
            timestamp: 'Yesterday 3:15 PM',
            isOwn: true
          }
        ]
      },
      {
        id: '5',
        name: 'TechStart Inc.',
        avatar: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=50&h=50&fit=crop',
        lastMessage: 'We\'d like to schedule an interview',
        timestamp: '2 days ago',
        unreadCount: 0,
        isOnline: false,
        university: 'Business',
        messages: [
          {
            id: '1',
            senderId: '1',
            content: 'Hello! I\'m interested in the software engineering internship position.',
            timestamp: '2 days ago 10:00 AM',
            isOwn: true
          },
          {
            id: '2',
            senderId: '6',
            content: 'Thank you for your interest! We\'ve reviewed your application.',
            timestamp: '2 days ago 2:00 PM',
            isOwn: false
          },
          {
            id: '3',
            senderId: '6',
            content: 'We\'d like to schedule a technical interview. Are you available this week?',
            timestamp: '2 days ago 2:05 PM',
            isOwn: false
          },
          {
            id: '4',
            senderId: '1',
            content: 'Yes, I\'m available! What day and time works best for you?',
            timestamp: '2 days ago 2:10 PM',
            isOwn: true
          }
        ]
      }
    ];
  };

  const [chats, setChats] = useState<Chat[]>(getInitialChats);

  // Save chats to localStorage whenever chats change
  useEffect(() => {
    localStorage.setItem('campuslink_chats', JSON.stringify(chats));
  }, [chats]);

  // Clear unread count when selecting a chat
  const handleChatSelect = (chatId: string) => {
    setSelectedChat(chatId);
    
    // Clear unread count for the selected chat
    setChats(prevChats => 
      prevChats.map(chat => {
        if (chat.id === chatId && chat.unreadCount > 0) {
          return {
            ...chat,
            unreadCount: 0
          };
        }
        return chat;
      })
    );
  };

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedChatData = chats.find(chat => chat.id === selectedChat);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMessage.trim() || !selectedChat) return;

    const currentTime = new Date();
    const timeString = currentTime.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });

    const newMsg: Message = {
      id: Date.now().toString(),
      senderId: '1', // Current user ID
      content: newMessage.trim(),
      timestamp: timeString,
      isOwn: true
    };

    // Update the chat with the new message
    setChats(prevChats => 
      prevChats.map(chat => {
        if (chat.id === selectedChat) {
          return {
            ...chat,
            messages: [...chat.messages, newMsg],
            lastMessage: newMessage.trim(),
            timestamp: 'now'
          };
        }
        return chat;
      })
    );

    // Clear the input
    setNewMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e as any);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden" style={{ height: '600px' }}>
        <div className="flex h-full">
          {/* Chat List Sidebar */}
          <div className="w-1/3 border-r border-gray-200 flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Messages</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Chat List */}
            <div className="flex-1 overflow-y-auto">
              {filteredChats.map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => handleChatSelect(chat.id)}
                  className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedChat === chat.id ? 'bg-blue-50 border-blue-200' : ''
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img
                        src={chat.avatar}
                        alt={chat.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      {chat.isOnline && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-gray-900 truncate">{chat.name}</h3>
                        <span className="text-xs text-gray-500">{chat.timestamp}</span>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">{chat.university}</p>
                      <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                    </div>
                    {chat.unreadCount > 0 && (
                      <div className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {chat.unreadCount}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Window */}
          <div className="flex-1 flex flex-col">
            {selectedChatData ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img
                        src={selectedChatData.avatar}
                        alt={selectedChatData.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      {selectedChatData.isOnline && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">{selectedChatData.name}</h3>
                      <p className="text-sm text-gray-600">{selectedChatData.university}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md">
                      <Phone className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md">
                      <Video className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {selectedChatData.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.isOwn
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p className={`text-xs mt-1 ${
                          message.isOwn ? 'text-blue-100' : 'text-gray-500'
                        }`}>
                          {message.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200">
                  <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type a message..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button 
                      type="submit"
                      disabled={!newMessage.trim()}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                    >
                      <Send className="w-4 h-4" />
                      <span className="hidden sm:inline">Send</span>
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
                  <p className="text-gray-600">Choose a chat from the sidebar to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatList;
