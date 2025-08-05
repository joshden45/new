import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  MessageCircle, 
  Search,
  MoreHorizontal,
  UserCheck,
  UserX
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem
} from '../components/ui/dropdown-menu';
import { friends, users, currentUser } from '../mockData';

const Friends = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  // Mock friend requests
  const friendRequests = [
    {
      id: 1,
      user: {
        id: 5,
        name: "Alex Thompson",
        profilePicture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        mutualFriends: 5,
        workplace: "Google"
      },
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
    },
    {
      id: 2,
      user: {
        id: 6,
        name: "Jessica Chen",
        profilePicture: "https://images.unsplash.com/photo-1494790108755-2616b612b923?w=150&h=150&fit=crop&crop=face",
        mutualFriends: 12,
        workplace: "Microsoft"
      },
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000)
    },
    {
      id: 3,
      user: {
        id: 7,
        name: "David Rodriguez",
        profilePicture: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        mutualFriends: 8,
        workplace: "Amazon"
      },
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
    }
  ];

  // Mock suggested friends
  const suggestedFriends = [
    {
      id: 1,
      user: {
        id: 8,
        name: "Emma Wilson",
        profilePicture: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        mutualFriends: 15,
        workplace: "Apple",
        education: "Stanford University"
      },
      reason: "Works at Apple"
    },
    {
      id: 2,
      user: {
        id: 9,
        name: "Ryan Martinez",
        profilePicture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        mutualFriends: 7,
        workplace: "Tesla",
        education: "MIT"
      },
      reason: "15 mutual friends"
    },
    {
      id: 3,
      user: {
        id: 10,
        name: "Sophia Garcia",
        profilePicture: "https://images.unsplash.com/photo-1494790108755-2616b612b923?w=150&h=150&fit=crop&crop=face",
        mutualFriends: 22,
        workplace: "Netflix",
        education: "UC Berkeley"
      },
      reason: "Went to UC Berkeley"
    }
  ];

  const filteredFriends = friends.filter(friend =>
    friend.user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - new Date(timestamp);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Friends</h1>
        <p className="text-gray-600">Connect with people you know</p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            type="text"
            placeholder="Search friends..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-gray-100 border-none focus:bg-white focus:shadow-md"
          />
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-6 bg-white border rounded-lg p-1">
          <TabsTrigger value="all" className="flex items-center justify-center space-x-2">
            <Users className="w-4 h-4" />
            <span>All Friends</span>
          </TabsTrigger>
          <TabsTrigger value="requests" className="flex items-center justify-center space-x-2">
            <UserPlus className="w-4 h-4" />
            <span>Requests</span>
            {friendRequests.length > 0 && (
              <Badge className="ml-2 bg-red-500 text-white">{friendRequests.length}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="suggestions" className="flex items-center justify-center space-x-2">
            <UserCheck className="w-4 h-4" />
            <span>Suggestions</span>
          </TabsTrigger>
          <TabsTrigger value="online" className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Online</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFriends.map((friend) => (
              <Card key={friend.id} className="bg-white shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="relative">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src={friend.user.profilePicture} />
                        <AvatarFallback>{friend.user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      {friend.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{friend.user.name}</h3>
                      <p className="text-sm text-gray-500">{friend.mutualFriends} mutual friends</p>
                      {friend.isOnline && (
                        <Badge variant="secondary" className="mt-1 bg-green-100 text-green-800">
                          Online
                        </Badge>
                      )}
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Profile</DropdownMenuItem>
                        <DropdownMenuItem>Unfriend</DropdownMenuItem>
                        <DropdownMenuItem>Block</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                    <Button variant="outline" className="flex-1">
                      View Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="requests">
          <div className="space-y-4">
            {friendRequests.map((request) => (
              <Card key={request.id} className="bg-white shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src={request.user.profilePicture} />
                        <AvatarFallback>{request.user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-gray-900">{request.user.name}</h3>
                        <p className="text-sm text-gray-500">{request.user.mutualFriends} mutual friends</p>
                        {request.user.workplace && (
                          <p className="text-sm text-gray-500">Works at {request.user.workplace}</p>
                        )}
                        <p className="text-xs text-gray-400 mt-1">
                          {formatTimeAgo(request.timestamp)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                        <UserCheck className="w-4 h-4 mr-2" />
                        Accept
                      </Button>
                      <Button variant="outline" className="text-gray-600">
                        <UserX className="w-4 h-4 mr-2" />
                        Decline
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="suggestions">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {suggestedFriends.map((suggestion) => (
              <Card key={suggestion.id} className="bg-white shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <Avatar className="w-20 h-20 mx-auto mb-3">
                      <AvatarImage src={suggestion.user.profilePicture} />
                      <AvatarFallback>{suggestion.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <h3 className="font-semibold text-gray-900">{suggestion.user.name}</h3>
                    <p className="text-sm text-gray-500">{suggestion.user.mutualFriends} mutual friends</p>
                    {suggestion.user.workplace && (
                      <p className="text-sm text-gray-500">Works at {suggestion.user.workplace}</p>
                    )}
                    <Badge variant="secondary" className="mt-2 bg-blue-100 text-blue-800">
                      {suggestion.reason}
                    </Badge>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                      <UserPlus className="w-4 h-4 mr-2" />
                      Add Friend
                    </Button>
                    <Button variant="outline" className="flex-1">
                      Remove
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="online">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {friends.filter(friend => friend.isOnline).map((friend) => (
              <Card key={friend.id} className="bg-white shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="relative">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src={friend.user.profilePicture} />
                        <AvatarFallback>{friend.user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{friend.user.name}</h3>
                      <Badge className="bg-green-100 text-green-800">
                        Online now
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                    <Button variant="outline" className="flex-1">
                      View Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Friends;