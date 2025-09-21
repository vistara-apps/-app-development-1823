import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import { Settings, TrendingUp, Heart, Zap } from 'lucide-react';
import { mockUsers, mockCreators, mockContentItems, mockTips } from '../data/mockData';
import CreatorProfileCard from '../components/CreatorProfileCard';
import ContentCard from '../components/ContentCard';

const ProfilePage = () => {
  const { address, isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock current user data (in real app, this would come from authenticated user)
  const currentUser = mockUsers[0];
  const currentCreator = mockCreators[0];
  const userContent = mockContentItems.filter(item => item.creatorId === currentUser.farcasterId);
  const userTips = mockTips.filter(tip => tip.tipsterUserId === currentUser.farcasterId);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'content', label: 'My Content' },
    { id: 'tips', label: 'Tips Sent' },
  ];

  const stats = [
    {
      icon: TrendingUp,
      label: 'Total Earned',
      value: '0.156 ETH',
      subtext: 'From 35 tips'
    },
    {
      icon: Heart,
      label: 'Content Items',
      value: userContent.length.toString(),
      subtext: 'Published'
    },
    {
      icon: Zap,
      label: 'Tips Sent',
      value: userTips.length.toString(),
      subtext: 'To creators'
    }
  ];

  if (!isConnected) {
    return (
      <div className="max-w-screen-md mx-auto px-6 py-12">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
            <Zap className="text-primary" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-text">Connect Your Wallet</h2>
          <p className="text-text/70">
            Connect your wallet to view your profile and start tipping creators.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-screen-md mx-auto px-6 py-6 space-y-6">
      {/* Profile Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-text">Profile</h1>
          <button className="p-2 text-text/60 hover:text-primary transition-colors">
            <Settings size={20} />
          </button>
        </div>
        
        <CreatorProfileCard 
          creator={currentCreator}
          user={currentUser}
          variant="detailed"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-surface rounded-lg p-4 text-center">
              <Icon className="text-primary mx-auto mb-2" size={24} />
              <p className="text-lg font-semibold text-text">{stat.value}</p>
              <p className="text-xs text-text/60">{stat.subtext}</p>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-surface rounded-lg p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-primary text-bg'
                : 'text-text hover:text-primary'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="space-y-4">
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text">Recent Activity</h3>
            <div className="bg-surface rounded-lg p-4 text-center text-text/60">
              <p>Activity feed coming soon...</p>
            </div>
          </div>
        )}

        {activeTab === 'content' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text">My Content ({userContent.length})</h3>
            {userContent.length > 0 ? (
              <div className="space-y-6">
                {userContent.map((content) => (
                  <ContentCard 
                    key={content.id}
                    content={content}
                    creator={{ ...currentCreator, profilePicUrl: currentUser.profilePicUrl }}
                    variant="viewable"
                  />
                ))}
              </div>
            ) : (
              <div className="bg-surface rounded-lg p-8 text-center text-text/60">
                <p>No content published yet</p>
                <p className="text-sm mt-1">Use the Create tab to publish your first piece</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'tips' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text">Tips Sent ({userTips.length})</h3>
            {userTips.length > 0 ? (
              <div className="space-y-3">
                {userTips.map((tip) => {
                  const content = mockContentItems.find(c => c.id === tip.contentItemId);
                  return (
                    <div key={tip.tipId} className="bg-surface rounded-lg p-4 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={content?.contentUrl} 
                          alt={content?.title}
                          className="w-12 h-12 rounded-md object-cover"
                        />
                        <div>
                          <p className="font-medium text-text">{content?.title}</p>
                          <p className="text-xs text-text/60">
                            {new Date(tip.timestamp).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-accent">${tip.amount}</p>
                        <p className="text-xs text-text/60">{tip.currency}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-surface rounded-lg p-8 text-center text-text/60">
                <p>No tips sent yet</p>
                <p className="text-sm mt-1">Start supporting creators in the Discover tab</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;