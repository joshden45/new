import React, { useState } from 'react';
import { 
  Search, 
  Send, 
  Phone, 
  Video, 
  Info, 
  Smile, 
  Paperclip,
  MoreHorizontal,
  Circle
} from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Separator } from '../components/ui/separator';
import { ScrollArea } from '../components/ui/scroll-area';
import { friends, currentUser } from '../mockData';

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock conversations
  const conversations = [
    {
      id: 1,
      user: friends[0].user,
      lastMessage: "Hey! How's your project going?",
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      unreadCount: 2,
      isOnline: true,
      messages: [
        {
          id: 1,
          senderId: friends[0].user.id,
          content: "Hey! How are you doing?",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          isRead: true
        },
        {
          id: 2,
          senderId: currentUser.id,
          content: "I'm doing great! Just working on a new project.",
          timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000),
          isRead: true
        },
        {
          id: 3,
          senderId: friends[0].user.id,
          content: "That sounds exciting! What kind of project?",
          timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
          isRead: true
        },
        {
          id: 4,
          senderId: currentUser.id,
          content: "It's a social media platform, similar to Facebook but with some modern twists!",
          timestamp: new Date(Date.now() - 30 * 60 * 1000),
          isRead: true
        },
        {
          id: 5,
          senderId: friends[0].user.id,
          content: "Hey! How's your project going?",
          timestamp: new Date(Date.now() - 10 * 60 * 1000),
          isRead: false
        },
        {
          id: 6,
          senderId: friends[0].user.id,
          content: "Would love to see it when it's ready!",
          timestamp: new Date(Date.now() - 5 * 60 * 1000),
          isRead: false
        }
      ]
    },
    {
      id: 2,
      user: friends[1].user,
      lastMessage: "Thanks for the recommendation!",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      unreadCount: 0,
      isOnline: false,
      messages: [
        {
          id: 1,
          senderId: currentUser.id,
          content: "Have you checked out that new design tool I mentioned?",
          timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
          isRead: true
        },
        {
          id: 2,
          senderId: friends[1].user.id,
          content: "Thanks for the recommendation!",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          isRead: true
        }
      ]
    },
    {
      id: 3,
      user: friends[2].user,
      lastMessage: "See you tomorrow!",
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      unreadCount: 0,
      isOnline: true,
      messages: [
        {
          id: 1,
          senderId: friends[2].user.id,
          content: "Are we still on for coffee tomorrow?",
          timestamp: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000),
          isRead: true
        },
        {
          id: 2,
          senderId: currentUser.id,
          content: "Absolutely! Looking forward to it.",
          timestamp: new Date(Date.now() - 1.2 * 24 * 60 * 60 * 1000),
          isRead: true
        },
        {
          id: 3,
          senderId: friends[2].user.id,
          content: "See you tomorrow!",
          timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
          isRead: true
        }
      ]
    }
  ];

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - new Date(timestamp);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    return `${days}d`;
  };

  const formatMessageTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() && selectedChat) {
      const message = {
        id: Date.now(),
        senderId: currentUser.id,
        content: newMessage,
        timestamp: new Date(),
        isRead: true
      };
      
      // Update the conversation with the new message
      const updatedConversations = conversations.map(conv =>
        conv.id === selectedChat.id
          ? { ...conv, messages: [...conv.messages, message] }
          : conv
      );
      
      setNewMessage('');
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-8rem)]">
        {/* Conversations List */}
        <div className="lg:col-span-4">
          <Card className="h-full bg-white shadow-sm">
            <CardContent className="p-0 h-full flex flex-col">
              {/* Header */}
              <div className="p-4 border-b">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Messages</h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    type="text"
                    placeholder="Search conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-gray-100 border-none focus:bg-white focus:shadow-sm"
                  />
                </div>
              </div>

              {/* Conversations */}
              <ScrollArea className="flex-1">
                <div className="p-2">
                  {filteredConversations.map((conversation) => (
                    <div
                      key={conversation.id}
                      onClick={() => setSelectedChat(conversation)}
                      className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                        selectedChat?.id === conversation.id
                          ? 'bg-blue-50 border-l-4 border-blue-500'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="relative">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={conversation.user.profilePicture} />
                          <AvatarFallback>{conversation.user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        {conversation.isOnline && (
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-gray-900 truncate">
                            {conversation.user.name}
                          </h3>
                          <span className="text-xs text-gray-500">
                            {formatTime(conversation.timestamp)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-gray-600 truncate">
                            {conversation.lastMessage}
                          </p>
                          {conversation.unreadCount > 0 && (
                            <div className="bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                              {conversation.unreadCount}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-8">
          {selectedChat ? (
            <Card className="h-full bg-white shadow-sm">
              <CardContent className="p-0 h-full flex flex-col">
                {/* Chat Header */}
                <div className="p-4 border-b flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={selectedChat.user.profilePicture} />
                        <AvatarFallback>{selectedChat.user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      {selectedChat.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{selectedChat.user.name}</h3>
                      <p className="text-sm text-gray-500">
                        {selectedChat.isOnline ? 'Active now' : 'Last seen recently'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" className="rounded-full p-2">
                      <Phone className="w-5 h-5 text-blue-600" />
                    </Button>
                    <Button variant="ghost" size="sm" className="rounded-full p-2">
                      <Video className="w-5 h-5 text-blue-600" />
                    </Button>
                    <Button variant="ghost" size="sm" className="rounded-full p-2">
                      <Info className="w-5 h-5 text-gray-600" />
                    </Button>
                  </div>
                </div>

                {/* Messages */}
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {selectedChat.messages.map((message) => {
                      const isCurrentUser = message.senderId === currentUser.id;
                      const sender = isCurrentUser ? currentUser : selectedChat.user;
                      
                      return (
                        <div
                          key={message.id}
                          className={`flex items-end space-x-2 ${
                            isCurrentUser ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          {!isCurrentUser && (
                            <Avatar className="w-8 h-8">
                              <AvatarImage src={sender.profilePicture} />
                              <AvatarFallback>{sender.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                          )}
                          
                          <div
                            className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                              isCurrentUser
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-900'
                            }`}
                          >
                            <p className="text-sm">{message.content}</p>
                            <p
                              className={`text-xs mt-1 ${
                                isCurrentUser ? 'text-blue-100' : 'text-gray-500'
                              }`}
                            >
                              {formatMessageTime(message.timestamp)}
                            </p>
                          </div>
                          
                          {isCurrentUser && (
                            <Avatar className="w-8 h-8">
                              <AvatarImage src={sender.profilePicture} />
                              <AvatarFallback>{sender.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>

                {/* Message Input */}
                <div className="p-4 border-t">
                  <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
                    <Button variant="ghost" size="sm" className="rounded-full p-2">
                      <Paperclip className="w-5 h-5 text-gray-600" />
                    </Button>
                    
                    <div className="flex-1 relative">
                      <Input
                        type="text"
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        className="pr-12 bg-gray-100 border-none rounded-full focus:bg-white focus:shadow-sm"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 rounded-full p-1"
                      >
                        <Smile className="w-4 h-4 text-gray-600" />
                      </Button>
                    </div>
                    
                    <Button
                      type="submit"
                      disabled={!newMessage.trim()}
                      className="rounded-full bg-blue-600 hover:bg-blue-700 text-white p-2 disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </form>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="h-full bg-white shadow-sm">
              <CardContent className="p-0 h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Circle className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Select a conversation
                  </h3>
                  <p className="text-gray-500">
                    Choose a conversation from the list to start messaging
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;