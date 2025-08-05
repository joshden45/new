// Mock data for SocialConnect - Facebook clone
export const users = [
  {
    id: 1,
    name: "John Smith",
    profilePicture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    coverPhoto: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=300&fit=crop",
    bio: "Software engineer passionate about technology and innovation",
    location: "San Francisco, CA",
    workplace: "Tech Corp",
    education: "Stanford University",
    friendsCount: 452,
    isOnline: true
  },
  {
    id: 2,
    name: "Sarah Johnson",
    profilePicture: "https://images.unsplash.com/photo-1494790108755-2616b612b923?w=150&h=150&fit=crop&crop=face",
    coverPhoto: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&h=300&fit=crop",
    bio: "Designer and artist living life to the fullest",
    location: "New York, NY",
    workplace: "Creative Studio",
    education: "Art Institute",
    friendsCount: 328,
    isOnline: false
  },
  {
    id: 3,
    name: "Mike Wilson",
    profilePicture: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    coverPhoto: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=300&fit=crop",
    bio: "Travel enthusiast and photographer",
    location: "Los Angeles, CA",
    workplace: "Freelancer",
    education: "UCLA",
    friendsCount: 289,
    isOnline: true
  },
  {
    id: 4,
    name: "Emily Davis",
    profilePicture: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    coverPhoto: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&h=300&fit=crop",
    bio: "Marketing professional and food blogger",
    location: "Chicago, IL",
    workplace: "Marketing Agency",
    education: "Northwestern University",
    friendsCount: 567,
    isOnline: true
  }
];

export const posts = [
  {
    id: 1,
    userId: 1,
    user: users[0],
    content: "Just launched my new project! Excited to share it with everyone. Working on this for months and finally seeing it come to life. Technology has the power to change the world! 🚀",
    image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=500&h=400&fit=crop",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    likes: 42,
    comments: [
      {
        id: 1,
        userId: 2,
        user: users[1],
        content: "Congratulations! This looks amazing!",
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        likes: 3
      },
      {
        id: 2,
        userId: 3,
        user: users[2],
        content: "Can't wait to try it out!",
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        likes: 1
      }
    ],
    shares: 8,
    isLiked: false
  },
  {
    id: 2,
    userId: 4,
    user: users[3],
    content: "Amazing sunset from my weekend trip to the mountains. Nature never fails to inspire me. Sometimes you need to disconnect to reconnect with what truly matters.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    likes: 89,
    comments: [
      {
        id: 3,
        userId: 1,
        user: users[0],
        content: "Absolutely stunning! Where was this taken?",
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
        likes: 5
      }
    ],
    shares: 12,
    isLiked: true
  },
  {
    id: 3,
    userId: 2,
    user: users[1],
    content: "Working on some new design concepts today. The creative process is so fascinating - sometimes the best ideas come when you least expect them!",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    likes: 23,
    comments: [],
    shares: 3,
    isLiked: false
  },
  {
    id: 4,
    userId: 3,
    user: users[2],
    content: "Just got back from an incredible photography workshop. Met so many talented artists and learned new techniques. The photography community is amazing!",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&h=400&fit=crop",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    likes: 67,
    comments: [
      {
        id: 4,
        userId: 4,
        user: users[3],
        content: "Love seeing your growth as a photographer!",
        timestamp: new Date(Date.now() - 7 * 60 * 60 * 1000),
        likes: 2
      }
    ],
    shares: 5,
    isLiked: true
  }
];

export const stories = [
  {
    id: 1,
    userId: 1,
    user: users[0],
    image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=300&h=500&fit=crop",
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    isViewed: false
  },
  {
    id: 2,
    userId: 2,
    user: users[1],
    image: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=300&h=500&fit=crop",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    isViewed: true
  },
  {
    id: 3,
    userId: 4,
    user: users[3],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=500&fit=crop",
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
    isViewed: false
  }
];

export const friends = [
  {
    id: 1,
    user: users[1],
    mutualFriends: 12,
    isOnline: false
  },
  {
    id: 2,
    user: users[2],
    mutualFriends: 8,
    isOnline: true
  },
  {
    id: 3,
    user: users[3],
    mutualFriends: 23,
    isOnline: true
  }
];

export const notifications = [
  {
    id: 1,
    type: 'like',
    user: users[1],
    content: 'liked your post',
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    isRead: false
  },
  {
    id: 2,
    type: 'comment',
    user: users[2],
    content: 'commented on your post',
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    isRead: false
  },
  {
    id: 3,
    type: 'friend',
    user: users[3],
    content: 'sent you a friend request',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    isRead: true
  }
];

// Current user (selected user)
export let currentUser = users[0];

export const setCurrentUser = (userId) => {
  currentUser = users.find(user => user.id === userId) || users[0];
};