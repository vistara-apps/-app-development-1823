import React from 'react';
import { mockContentItems, mockCreators, mockUsers } from '../data/mockData';
import ContentCard from '../components/ContentCard';
import CreatorProfileCard from '../components/CreatorProfileCard';

const DiscoverPage = () => {
  const getCreatorAndUser = (creatorId) => {
    const creator = mockCreators.find(c => c.userId === creatorId);
    const user = mockUsers.find(u => u.farcasterId === creatorId);
    return { creator, user };
  };

  const featuredCreators = mockCreators.slice(0, 2);

  return (
    <div className="max-w-screen-md mx-auto px-6 py-6 space-y-6">
      {/* Featured Creators */}
      <section>
        <h2 className="text-xl font-semibold text-text mb-4">Featured Creators</h2>
        <div className="space-y-3">
          {featuredCreators.map((creator) => {
            const user = mockUsers.find(u => u.farcasterId === creator.userId);
            return (
              <CreatorProfileCard 
                key={creator.userId}
                creator={creator}
                user={user}
                variant="detailed"
              />
            );
          })}
        </div>
      </section>

      {/* Latest Content */}
      <section>
        <h2 className="text-xl font-semibold text-text mb-4">Latest Content</h2>
        <div className="space-y-6">
          {mockContentItems.map((content) => {
            const { creator, user } = getCreatorAndUser(content.creatorId);
            return (
              <ContentCard 
                key={content.id}
                content={content}
                creator={{ ...creator, profilePicUrl: user.profilePicUrl }}
                variant="tipable"
              />
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default DiscoverPage;