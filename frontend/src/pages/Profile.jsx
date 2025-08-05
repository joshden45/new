import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { 
  Camera, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Users, 
  Image as ImageIcon,
  MoreHorizontal,
  Edit,
  MessageCircle,
  UserPlus
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Separator } from '../components/ui/separator';
import PostCard from '../components/PostCard';
import CreatePost from '../components/CreatePost';
import { users, posts, currentUser, friends } from '../mockData';

const Profile = () => {
  const { userId } = useParams();
  const profileUser = users.find(user => user.id === parseInt(userId)) || currentUser;
  const isOwnProfile = profileUser.id === currentUser.id;
  const userPosts = posts.filter(post => post.userId === profileUser.id);
  const [activeTab, setActiveTab] = useState('posts');
  const [profilePosts, setProfilePosts] = useState(userPosts);

  const handleCreatePost = (newPost) => {
    setProfilePosts([newPost, ...profilePosts]);
  };

  const handleLike = (postId, isLiked) => {
    setProfilePosts(prev => 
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

    setProfilePosts(prev =>
      prev.map(post =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      )
    );
  };

  const userPhotos = [
    "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop"
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Cover Photo and Profile Info */}
      <Card className="mb-6 overflow-hidden bg-white shadow-sm">
        <CardContent className="p-0">
          {/* Cover Photo */}
          <div className="relative h-80 bg-gradient-to-r from-blue-400 to-blue-600">
            <img 
              src={profileUser.coverPhoto} 
              alt="Cover" 
              className="w-full h-full object-cover"
            />
            {isOwnProfile && (
              <Button 
                variant="ghost" 
                size="sm"
                className="absolute bottom-4 right-4 bg-white bg-opacity-90 hover:bg-opacity-100 text-gray-800"
              >
                <Camera className="w-4 h-4 mr-2" />
                Edit Cover Photo
              </Button>
            )}
          </div>

          {/* Profile Info */}
          <div className="px-6 py-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-end space-y-4 sm:space-y-0 sm:space-x-6">
              {/* Profile Picture */}
              <div className="relative -mt-20">
                <Avatar className="w-40 h-40 border-8 border-white shadow-lg">
                  <AvatarImage src={profileUser.profilePicture} />
                  <AvatarFallback className="text-4xl">{profileUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
                {isOwnProfile && (
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="absolute bottom-2 right-2 bg-gray-100 hover:bg-gray-200 rounded-full p-2"
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                )}
              </div>

              {/* User Info */}
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">{profileUser.name}</h1>
                    <p className="text-lg text-gray-600 mt-1">{profileUser.bio}</p>
                    <p className="text-sm text-gray-500 mt-2">{profileUser.friendsCount} friends</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center space-x-3 mt-4 sm:mt-0">
                    {isOwnProfile ? (
                      <>
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Profile
                        </Button>
                        <Button variant="outline">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                          <UserPlus className="w-4 h-4 mr-2" />
                          Add Friend
                        </Button>
                        <Button variant="outline">
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Message
                        </Button>
                        <Button variant="outline">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>

                {/* Additional Info */}
                <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-gray-600">
                  {profileUser.workplace && (
                    <div className="flex items-center">
                      <Briefcase className="w-4 h-4 mr-2" />
                      Works at {profileUser.workplace}
                    </div>
                  )}
                  {profileUser.education && (
                    <div className="flex items-center">
                      <GraduationCap className="w-4 h-4 mr-2" />
                      Studied at {profileUser.education}
                    </div>
                  )}
                  {profileUser.location && (
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      Lives in {profileUser.location}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-6 bg-white border rounded-lg p-1">
          <TabsTrigger value="posts" className="flex items-center justify-center space-x-2">
            <span>Posts</span>
          </TabsTrigger>
          <TabsTrigger value="about" className="flex items-center justify-center space-x-2">
            <span>About</span>
          </TabsTrigger>
          <TabsTrigger value="friends" className="flex items-center justify-center space-x-2">
            <Users className="w-4 h-4" />
            <span>Friends</span>
          </TabsTrigger>
          <TabsTrigger value="photos" className="flex items-center justify-center space-x-2">
            <ImageIcon className="w-4 h-4" />
            <span>Photos</span>
          </TabsTrigger>
        </TabsList>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* About Card */}
            <Card className="bg-white shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">About</h3>
                <div className="space-y-3">
                  {profileUser.bio && (
                    <p className="text-gray-700">{profileUser.bio}</p>
                  )}
                  {profileUser.workplace && (
                    <div className="flex items-center text-gray-600">
                      <Briefcase className="w-4 h-4 mr-3" />
                      <span>Works at <strong>{profileUser.workplace}</strong></span>
                    </div>
                  )}
                  {profileUser.education && (
                    <div className="flex items-center text-gray-600">
                      <GraduationCap className="w-4 h-4 mr-3" />
                      <span>Studied at <strong>{profileUser.education}</strong></span>
                    </div>
                  )}
                  {profileUser.location && (
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-3" />
                      <span>Lives in <strong>{profileUser.location}</strong></span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Photos Preview */}
            <Card className="bg-white shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold">Photos</h3>
                  <Button variant="ghost" size="sm" className="text-blue-600">
                    See all photos
                  </Button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {userPhotos.slice(0, 9).map((photo, index) => (
                    <div key={index} className="aspect-square">
                      <img 
                        src={photo} 
                        alt={`Photo ${index + 1}`}
                        className="w-full h-full object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Friends Preview */}
            <Card className="bg-white shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold">
                    Friends <span className="text-gray-500 font-normal">({profileUser.friendsCount})</span>
                  </h3>
                  <Button variant="ghost" size="sm" className="text-blue-600">
                    See all friends
                  </Button>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {friends.slice(0, 6).map((friend) => (
                    <div key={friend.id} className="text-center">
                      <Avatar className="w-16 h-16 mx-auto mb-2">
                        <AvatarImage src={friend.user.profilePicture} />
                        <AvatarFallback>{friend.user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <p className="text-sm font-medium text-gray-900 leading-tight">
                        {friend.user.name.split(' ')[0]}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8">
            <TabsContent value="posts" className="space-y-6">
              {isOwnProfile && <CreatePost onCreatePost={handleCreatePost} />}
              
              <div className="space-y-6">
                {profilePosts.length > 0 ? (
                  profilePosts.map((post) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      onLike={handleLike}
                      onComment={handleComment}
                    />
                  ))
                ) : (
                  <Card className="bg-white shadow-sm">
                    <CardContent className="p-8 text-center">
                      <p className="text-gray-500">No posts yet.</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="about">
              <Card className="bg-white shadow-sm">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-semibold mb-6">About {profileUser.name}</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-medium mb-3">Bio</h4>
                      <p className="text-gray-700">{profileUser.bio}</p>
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <h4 className="text-lg font-medium mb-3">Work and Education</h4>
                      <div className="space-y-3">
                        {profileUser.workplace && (
                          <div className="flex items-center">
                            <Briefcase className="w-5 h-5 mr-3 text-gray-400" />
                            <span>Works at <strong>{profileUser.workplace}</strong></span>
                          </div>
                        )}
                        {profileUser.education && (
                          <div className="flex items-center">
                            <GraduationCap className="w-5 h-5 mr-3 text-gray-400" />
                            <span>Studied at <strong>{profileUser.education}</strong></span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <h4 className="text-lg font-medium mb-3">Location</h4>
                      {profileUser.location && (
                        <div className="flex items-center">
                          <MapPin className="w-5 h-5 mr-3 text-gray-400" />
                          <span>Lives in <strong>{profileUser.location}</strong></span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="friends">
              <Card className="bg-white shadow-sm">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-semibold mb-6">
                    Friends ({profileUser.friendsCount})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {friends.map((friend) => (
                      <div key={friend.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={friend.user.profilePicture} />
                          <AvatarFallback>{friend.user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{friend.user.name}</h4>
                          <p className="text-sm text-gray-500">{friend.mutualFriends} mutual friends</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="photos">
              <Card className="bg-white shadow-sm">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-semibold mb-6">Photos</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {userPhotos.map((photo, index) => (
                      <div key={index} className="aspect-square">
                        <img 
                          src={photo} 
                          alt={`Photo ${index + 1}`}
                          className="w-full h-full object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity shadow-sm"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </div>
      </Tabs>
    </div>
  );
};

export default Profile;