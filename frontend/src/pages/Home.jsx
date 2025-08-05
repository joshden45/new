import React, { useState, useEffect } from 'react';
import { User, TrendingUp, Calendar, Bookmark } from 'lucide-react';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';
import Stories from '../components/Stories';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Button } from '../components/ui/button';
import { Separator } from '../components/ui/separator';
import { posts, currentUser, friends } from '../mockData';

const Home = () => {
  const [feedPosts, setFeedPosts] = useState(posts);
  const [loading, setLoading] = useState(false);

  const handleCreatePost = (newPost) => {
    setFeedPosts([newPost, ...feedPosts]);
  };

  const handleLike = (postId, isLiked) => {
    setFeedPosts(prev => 
      prev.map(post => 
        post.id === postId 
          ? { ...post, likes: isLiked ? post.likes + 1 : post.likes - 1, isLiked }
          : post
      )
    );
  };

  const handleComment = (postId, commentText) => {
    const newComment = {
      id: Date.now(),
      userId: currentUser.id,
      user: currentUser,
      content: commentText,
      timestamp: new Date(),
      likes: 0
    };

    setFeedPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      )
    );
  };

  const handleShare = (postId) => {
    setFeedPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? { ...post, shares: post.shares + 1 }
          : post
      )
    );
  };

  const trendingTopics = [
    { name: "#TechTrends", posts: "12.5K posts" },
    { name: "#WorkFromHome", posts: "8.2K posts" },
    { name: "#Photography", posts: "15.7K posts" },
    { name: "#Travel2025", posts: "22.1K posts" },
    { name: "#Innovation", posts: "9.8K posts" }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: "Tech Meetup",
      date: "Jan 28",
      time: "7:00 PM",
      attendees: 124
    },
    {
      id: 2,
      title: "Photography Workshop",
      date: "Feb 2",
      time: "2:00 PM",
      attendees: 67
    },
    {
      id: 3,
      title: "Startup Networking",
      date: "Feb 5",
      time: "6:30 PM",
      attendees: 203
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar */}
        <div className="lg:col-span-3 space-y-6">
          {/* User Profile Card */}
          <Card className="bg-white shadow-sm">
            <CardContent className="p-0">
              <div 
                className="h-20 bg-gradient-to-r from-blue-400 to-blue-600 rounded-t-lg"
                style={{ 
                  backgroundImage: `url(${currentUser.coverPhoto})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              ></div>
              <div className="px-4 pb-4">
                <div className="flex flex-col items-center -mt-8">
                  <Avatar className="w-16 h-16 border-4 border-white">
                    <AvatarImage src={currentUser.profilePicture} />
                    <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h3 className="mt-2 font-semibold text-gray-900">{currentUser.name}</h3>
                  <p className="text-sm text-gray-500">{currentUser.bio}</p>
                </div>
                
                <Separator className="my-4" />
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Profile views</span>
                    <span className="font-medium text-blue-600">1,234</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Post impressions</span>
                    <span className="font-medium text-blue-600">5,678</span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="space-y-2">
                  <Button variant="ghost" size="sm" className="w-full justify-start text-gray-600 hover:bg-gray-50">
                    <Bookmark className="w-4 h-4 mr-3" />
                    Saved items
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Trending Topics */}
          <Card className="bg-white shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-orange-500" />
                Trending
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {trendingTopics.map((topic, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-blue-600 hover:underline cursor-pointer">
                        {topic.name}
                      </p>
                      <p className="text-xs text-gray-500">{topic.posts}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-6 space-y-6">
          {/* Stories */}
          <Stories />

          {/* Create Post */}
          <CreatePost onCreatePost={handleCreatePost} />

          {/* Posts Feed */}
          <div className="space-y-6">
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              feedPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={handleLike}
                  onComment={handleComment}
                  onShare={handleShare}
                />
              ))
            )}
          </div>

          {/* Load More */}
          <div className="text-center py-6">
            <Button 
              variant="outline" 
              onClick={() => {
                setLoading(true);
                setTimeout(() => setLoading(false), 1000);
              }}
              className="px-8"
            >
              Load more posts
            </Button>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-3 space-y-6">
          {/* Online Friends */}
          <Card className="bg-white shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center">
                <User className="w-5 h-5 mr-2 text-green-500" />
                Online Friends
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {friends.filter(friend => friend.isOnline).map((friend) => (
                  <div key={friend.id} className="flex items-center space-x-3">
                    <div className="relative">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={friend.user.profilePicture} />
                        <AvatarFallback>{friend.user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{friend.user.name}</p>
                      <p className="text-xs text-gray-500">Online now</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card className="bg-white shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-purple-500" />
                Upcoming Events
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="border-l-4 border-blue-500 pl-3">
                    <h4 className="font-medium text-gray-900">{event.title}</h4>
                    <p className="text-sm text-gray-600">{event.date} at {event.time}</p>
                    <p className="text-xs text-gray-500">{event.attendees} people interested</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Suggested Friends */}
          <Card className="bg-white shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">People You May Know</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                {friends.slice(0, 3).map((suggestion) => (
                  <div key={suggestion.id} className="flex items-center space-x-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={suggestion.user.profilePicture} />
                      <AvatarFallback>{suggestion.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{suggestion.user.name}</p>
                      <p className="text-xs text-gray-500">{suggestion.mutualFriends} mutual friends</p>
                      <div className="flex space-x-2 mt-2">
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 text-xs">
                          Add Friend
                        </Button>
                        <Button variant="outline" size="sm" className="px-3 py-1 text-xs">
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Home;