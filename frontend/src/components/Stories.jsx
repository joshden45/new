import React, { useState } from 'react';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { stories, currentUser } from '../mockData';

const Stories = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleStories = 5; // Number of stories visible at once

  const allStories = [
    {
      id: 'create',
      isCreateStory: true,
      user: currentUser
    },
    ...stories
  ];

  const nextStories = () => {
    if (currentIndex < allStories.length - visibleStories) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevStories = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - new Date(timestamp);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (hours < 24) return `${hours}h`;
    return `${days}d`;
  };

  return (
    <div className="mb-6">
      <div className="relative">
        <div className="flex space-x-3 overflow-hidden">
          {allStories.slice(currentIndex, currentIndex + visibleStories).map((story) => (
            <div key={story.id} className="flex-shrink-0">
              {story.isCreateStory ? (
                // Create Story Card
                <Card className="w-28 h-44 cursor-pointer hover:scale-105 transition-transform duration-200 bg-white shadow-sm">
                  <CardContent className="p-0 h-full relative">
                    <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-lg flex items-center justify-center">
                      <img 
                        src={currentUser.profilePicture} 
                        alt={currentUser.name}
                        className="w-full h-full object-cover rounded-t-lg"
                      />
                    </div>
                    <div className="absolute top-28 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center border-4 border-white">
                        <Plus className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <div className="px-2 py-3 text-center">
                      <p className="text-xs font-medium text-gray-900 leading-tight">
                        Create Story
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                // Regular Story Card
                <Card className="w-28 h-44 cursor-pointer hover:scale-105 transition-transform duration-200 shadow-sm">
                  <CardContent className="p-0 h-full relative">
                    <div 
                      className="h-full bg-cover bg-center rounded-lg relative"
                      style={{ backgroundImage: `url(${story.image})` }}
                    >
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 rounded-lg"></div>
                      
                      {/* User Avatar */}
                      <div className="absolute top-3 left-3">
                        <div className={`p-0.5 rounded-full ${story.isViewed ? 'bg-gray-400' : 'bg-blue-600'}`}>
                          <Avatar className="w-8 h-8 border-2 border-white">
                            <AvatarImage src={story.user.profilePicture} />
                            <AvatarFallback className="text-xs">{story.user.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                        </div>
                      </div>
                      
                      {/* User Name and Time */}
                      <div className="absolute bottom-3 left-3 right-3">
                        <p className="text-white text-xs font-medium leading-tight drop-shadow-sm">
                          {story.user.name.split(' ')[0]}
                        </p>
                        <p className="text-white text-xs opacity-90 drop-shadow-sm">
                          {formatTimeAgo(story.timestamp)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        {currentIndex > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={prevStories}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 w-8 h-8 rounded-full bg-white shadow-lg hover:bg-gray-50 p-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
        )}

        {currentIndex < allStories.length - visibleStories && (
          <Button
            variant="ghost"
            size="sm"
            onClick={nextStories}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 w-8 h-8 rounded-full bg-white shadow-lg hover:bg-gray-50 p-0"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default Stories;