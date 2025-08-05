import React, { useState, useRef } from 'react';
import { 
  Image, 
  Video, 
  Smile, 
  MapPin, 
  Users,
  X,
  Send
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Textarea } from './ui/textarea';
import { Separator } from './ui/separator';
import { currentUser } from '../mockData';

const CreatePost = ({ onCreatePost }) => {
  const [postContent, setPostContent] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (postContent.trim() || selectedImage) {
      const newPost = {
        id: Date.now(),
        userId: currentUser.id,
        user: currentUser,
        content: postContent,
        image: selectedImage,
        timestamp: new Date(),
        likes: 0,
        comments: [],
        shares: 0,
        isLiked: false
      };
      
      onCreatePost && onCreatePost(newPost);
      setPostContent('');
      setSelectedImage(null);
      setIsExpanded(false);
    }
  };

  const handleFocus = () => {
    setIsExpanded(true);
  };

  const handleCancel = () => {
    if (!postContent.trim() && !selectedImage) {
      setIsExpanded(false);
    }
  };

  return (
    <Card className="mb-6 shadow-sm bg-white">
      <CardContent className="p-4">
        <form onSubmit={handleSubmit}>
          {/* Header */}
          <div className="flex items-center space-x-3 mb-4">
            <Avatar className="w-10 h-10">
              <AvatarImage src={currentUser.profilePicture} />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <Textarea
                placeholder={`What's on your mind, ${currentUser.name.split(' ')[0]}?`}
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                onFocus={handleFocus}
                onBlur={handleCancel}
                className="resize-none border-none shadow-none focus:ring-0 text-lg placeholder:text-gray-500 bg-gray-50 rounded-3xl px-4 py-3 min-h-[50px]"
                rows={isExpanded ? 3 : 1}
              />
            </div>
          </div>

          {/* Selected Image Preview */}
          {selectedImage && (
            <div className="relative mb-4">
              <img 
                src={selectedImage} 
                alt="Selected" 
                className="w-full max-h-96 object-cover rounded-xl"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setSelectedImage(null)}
                className="absolute top-2 right-2 bg-gray-900 bg-opacity-60 hover:bg-opacity-80 text-white rounded-full p-2"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          )}

          {/* Expanded Options */}
          {isExpanded && (
            <>
              <Separator className="my-4" />
              
              {/* Media and Options */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-100 text-green-600"
                  >
                    <Image className="w-5 h-5" />
                    <span className="font-medium">Photo</span>
                  </Button>
                  
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-100 text-red-600"
                  >
                    <Video className="w-5 h-5" />
                    <span className="font-medium">Video</span>
                  </Button>
                  
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-100 text-yellow-600"
                  >
                    <Smile className="w-5 h-5" />
                    <span className="font-medium">Feeling</span>
                  </Button>
                  
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="hidden sm:flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-100 text-blue-600"
                  >
                    <MapPin className="w-5 h-5" />
                    <span className="font-medium">Location</span>
                  </Button>
                  
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="hidden sm:flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-100 text-purple-600"
                  >
                    <Users className="w-5 h-5" />
                    <span className="font-medium">Tag People</span>
                  </Button>
                </div>

                <Button
                  type="submit"
                  disabled={!postContent.trim() && !selectedImage}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Post</span>
                </Button>
              </div>
            </>
          )}

          {/* Quick Actions (when not expanded) */}
          {!isExpanded && (
            <>
              <Separator className="my-4" />
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center space-x-2 text-green-600 hover:bg-green-50"
                  >
                    <Image className="w-5 h-5" />
                    <span className="hidden sm:inline">Photo/Video</span>
                  </Button>
                  
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="flex items-center space-x-2 text-yellow-600 hover:bg-yellow-50"
                  >
                    <Smile className="w-5 h-5" />
                    <span className="hidden sm:inline">Feeling/Activity</span>
                  </Button>
                </div>
              </div>
            </>
          )}

          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            className="hidden"
          />
        </form>
      </CardContent>
    </Card>
  );
};

export default CreatePost;