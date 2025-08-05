import React, { useState } from 'react';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  MoreHorizontal,
  Send
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem
} from './ui/dropdown-menu';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import { currentUser } from '../mockData';

const PostCard = ({ post, onLike, onComment, onShare }) => {
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [localLikes, setLocalLikes] = useState(post.likes);
  const [isLiked, setIsLiked] = useState(post.isLiked);

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - new Date(timestamp);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    return `${days}d`;
  };

  const handleLike = () => {
    const newIsLiked = !isLiked;
    setIsLiked(newIsLiked);
    setLocalLikes(prev => newIsLiked ? prev + 1 : prev - 1);
    onLike && onLike(post.id, newIsLiked);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      onComment && onComment(post.id, newComment);
      setNewComment('');
    }
  };

  return (
    <Card className="mb-6 shadow-sm hover:shadow-md transition-shadow duration-200 bg-white">
      <CardContent className="p-0">
        {/* Post Header */}
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src={post.user.profilePicture} />
              <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-gray-900 hover:underline cursor-pointer">
                {post.user.name}
              </h3>
              <p className="text-sm text-gray-500">
                {formatTimeAgo(post.timestamp)} • 🌍
              </p>
            </div>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full hover:bg-gray-100">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Save post</DropdownMenuItem>
              <DropdownMenuItem>Hide post</DropdownMenuItem>
              <DropdownMenuItem>Report post</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Post Content */}
        <div className="px-4 pb-3">
          <p className="text-gray-900 leading-relaxed whitespace-pre-wrap">
            {post.content}
          </p>
        </div>

        {/* Post Image */}
        {post.image && (
          <div className="w-full">
            <img 
              src={post.image} 
              alt="Post content" 
              className="w-full h-auto max-h-96 object-cover cursor-pointer hover:opacity-95 transition-opacity"
              onClick={() => {/* Handle image modal */}}
            />
          </div>
        )}

        {/* Post Stats */}
        <div className="px-4 py-3">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center space-x-4">
              {localLikes > 0 && (
                <span className="flex items-center space-x-1">
                  <div className="flex -space-x-1">
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                      <Heart className="w-3 h-3 text-white fill-current" />
                    </div>
                  </div>
                  <span>{localLikes}</span>
                </span>
              )}
            </div>
            <div className="flex items-center space-x-4">
              {post.comments.length > 0 && (
                <span>{post.comments.length} comments</span>
              )}
              {post.shares > 0 && (
                <span>{post.shares} shares</span>
              )}
            </div>
          </div>
        </div>

        <Separator />

        {/* Action Buttons */}
        <div className="flex items-center px-4 py-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLike}
            className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-lg transition-all duration-200 ${
              isLiked 
                ? 'text-red-600 hover:bg-red-50' 
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
            <span className="font-medium">{isLiked ? 'Liked' : 'Like'}</span>
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowComments(!showComments)}
            className="flex-1 flex items-center justify-center space-x-2 py-3 rounded-lg text-gray-600 hover:bg-gray-100 transition-all duration-200"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="font-medium">Comment</span>
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onShare && onShare(post.id)}
            className="flex-1 flex items-center justify-center space-x-2 py-3 rounded-lg text-gray-600 hover:bg-gray-100 transition-all duration-200"
          >
            <Share2 className="w-5 h-5" />
            <span className="font-medium">Share</span>
          </Button>
        </div>

        {/* Comments Section */}
        {showComments && (
          <>
            <Separator />
            <div className="p-4 space-y-4">
              {/* New Comment Input */}
              <form onSubmit={handleCommentSubmit} className="flex items-center space-x-3">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={currentUser.profilePicture} />
                  <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 flex items-center space-x-2">
                  <Input
                    type="text"
                    placeholder="Write a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="flex-1 bg-gray-100 border-none rounded-full px-4 py-2 focus:bg-white focus:shadow-sm"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    disabled={!newComment.trim()}
                    className="rounded-full p-2 bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </form>

              {/* Existing Comments */}
              {post.comments.map((comment) => (
                <div key={comment.id} className="flex items-start space-x-3">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={comment.user.profilePicture} />
                    <AvatarFallback>{comment.user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="bg-gray-100 rounded-2xl px-4 py-2">
                      <h4 className="font-semibold text-sm text-gray-900">
                        {comment.user.name}
                      </h4>
                      <p className="text-sm text-gray-800">{comment.content}</p>
                    </div>
                    <div className="flex items-center space-x-4 mt-1 ml-4">
                      <button className="text-xs text-gray-500 hover:underline">
                        Like
                      </button>
                      <button className="text-xs text-gray-500 hover:underline">
                        Reply
                      </button>
                      <span className="text-xs text-gray-500">
                        {formatTimeAgo(comment.timestamp)}
                      </span>
                      {comment.likes > 0 && (
                        <span className="text-xs text-gray-500">
                          {comment.likes} likes
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default PostCard;