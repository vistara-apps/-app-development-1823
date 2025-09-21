export const mockCreators = [
  {
    id: 1,
    userId: 'creator1',
    farcasterId: 'alice.eth',
    channelName: 'Alice Creates',
    description: 'Digital art and NFT creator',
    profilePicUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    walletAddress: '0x1234...5678',
    verified: true,
    socialLinks: ['@alice_creates'],
    followers: 1250
  },
  {
    id: 2,
    userId: 'creator2', 
    farcasterId: 'bob.base',
    channelName: 'Bob Builds',
    description: 'Web3 developer and educator',
    profilePicUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    walletAddress: '0x5678...9012',
    verified: true,
    socialLinks: ['@bob_builds'],
    followers: 892
  },
  {
    id: 3,
    userId: 'creator3',
    farcasterId: 'carol.crypto',
    channelName: 'Carol Codes',
    description: 'Smart contract auditor',
    profilePicUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    walletAddress: '0x9012...3456',
    verified: false,
    socialLinks: ['@carol_codes'],
    followers: 567
  }
];

export const mockContent = [
  {
    id: 1,
    creatorId: 1,
    title: 'NFT Collection Launch',
    description: 'Excited to share my latest digital art collection!',
    contentType: 'image',
    contentUrl: 'https://images.unsplash.com/photo-1634973357973-f2ed2657db3c?w=400&h=300&fit=crop',
    embedUrl: 'https://opensea.io/collection/alice-art',
    creationDate: '2024-01-15',
    tips: 24,
    totalTipped: 0.15
  },
  {
    id: 2,
    creatorId: 2,
    title: 'Web3 Tutorial Series',
    description: 'Learn how to build your first dApp from scratch',
    contentType: 'video',
    contentUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
    embedUrl: 'https://youtube.com/watch?v=example',
    creationDate: '2024-01-14',
    tips: 18,
    totalTipped: 0.08
  },
  {
    id: 3,
    creatorId: 3,
    title: 'Smart Contract Security Guide',
    description: 'Essential security practices for smart contract development',
    contentType: 'article',
    contentUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop',
    embedUrl: 'https://medium.com/@carol/security-guide',
    creationDate: '2024-01-13',
    tips: 12,
    totalTipped: 0.05
  }
];