export const mockUsers = [
  {
    farcasterId: "1",
    walletAddress: "0x1234...5678",
    bio: "Digital artist creating generative art",
    profilePicUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face",
    createdAt: "2024-01-15",
  },
  {
    farcasterId: "2", 
    walletAddress: "0x5678...9abc",
    bio: "Music producer and sound designer",
    profilePicUrl: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop&crop=face",
    createdAt: "2024-01-20",
  },
  {
    farcasterId: "3",
    walletAddress: "0x9abc...def0",
    bio: "Writer sharing daily thoughts and stories",
    profilePicUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b789?w=100&h=100&fit=crop&crop=face",
    createdAt: "2024-02-01",
  }
];

export const mockCreators = [
  {
    userId: "1",
    channelName: "ArtFlow",
    description: "Exploring the intersection of AI and creativity",
    socialLinks: ["@artflow", "artflow.eth"],
    verified: true,
  },
  {
    userId: "2",
    channelName: "SoundWaves",
    description: "Electronic music for the metaverse",
    socialLinks: ["@soundwaves", "sound.eth"],
    verified: true,
  },
  {
    userId: "3",
    channelName: "DailyThoughts",
    description: "Micro-stories and philosophical musings",
    socialLinks: ["@dailythoughts"],
    verified: false,
  }
];

export const mockContentItems = [
  {
    id: "1",
    creatorId: "1",
    contentUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
    contentType: "image",
    title: "Neon Dreams #42",
    description: "Latest piece in my cyberpunk series exploring digital consciousness",
    creationDate: "2024-01-22",
    embedUrl: "https://opensea.io/assets/1",
    tips: 12,
    totalTipped: "0.045 ETH"
  },
  {
    id: "2", 
    creatorId: "2",
    contentUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
    contentType: "audio",
    title: "Midnight Bass Drop",
    description: "Heavy bass track perfect for late night coding sessions",
    creationDate: "2024-01-21",
    embedUrl: "https://soundcloud.com/track/2",
    tips: 8,
    totalTipped: "0.032 ETH"
  },
  {
    id: "3",
    creatorId: "3", 
    contentUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
    contentType: "text",
    title: "On Digital Solitude",
    description: "A reflection on finding peace in our hyperconnected world",
    creationDate: "2024-01-20",
    embedUrl: "https://mirror.xyz/post/3",
    tips: 15,
    totalTipped: "0.058 ETH"
  },
  {
    id: "4",
    creatorId: "1",
    contentUrl: "https://images.unsplash.com/photo-1534312527009-56c7016453e6?w=400&h=300&fit=crop",
    contentType: "image", 
    title: "Abstract Flow #7",
    description: "Generative art piece exploring fluid dynamics",
    creationDate: "2024-01-19",
    embedUrl: "https://opensea.io/assets/4",
    tips: 6,
    totalTipped: "0.021 ETH"
  }
];

export const mockTips = [
  {
    tipId: "1",
    tipsterUserId: "2",
    contentItemId: "1", 
    amount: "0.005",
    currency: "ETH",
    transactionHash: "0xabc123...",
    timestamp: "2024-01-22T10:30:00Z"
  },
  {
    tipId: "2",
    tipsterUserId: "3",
    contentItemId: "2",
    amount: "0.008", 
    currency: "ETH",
    transactionHash: "0xdef456...",
    timestamp: "2024-01-21T15:45:00Z"
  }
];