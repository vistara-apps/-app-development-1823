import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { mockContentItems, mockCreators, mockUsers } from '../data/mockData';
import ContentCard from '../components/ContentCard';
import CreatorProfileCard from '../components/CreatorProfileCard';

const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'creators', label: 'Creators' },
    { id: 'content', label: 'Content' },
  ];

  const getCreatorAndUser = (creatorId) => {
    const creator = mockCreators.find(c => c.userId === creatorId);
    const user = mockUsers.find(u => u.farcasterId === creatorId);
    return { creator, user };
  };

  const filteredContent = mockContentItems.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCreators = mockCreators.filter(creator => {
    const user = mockUsers.find(u => u.farcasterId === creator.userId);
    return creator.channelName.toLowerCase().includes(searchQuery.toLowerCase()) ||
           creator.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
           (user && user.bio.toLowerCase().includes(searchQuery.toLowerCase()));
  });

  return (
    <div className="max-w-screen-md mx-auto px-6 py-6 space-y-6">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text/60" size={20} />
        <input
          type="text"
          placeholder="Search creators, content..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-surface rounded-lg text-text placeholder-text/50 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Filters */}
      <div className="flex space-x-2">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeFilter === filter.id
                ? 'bg-primary text-bg'
                : 'bg-surface text-text hover:bg-surface/80'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="space-y-6">
        {searchQuery === '' ? (
          <div className="text-center py-12 text-text/60">
            <Search size={48} className="mx-auto mb-4 opacity-50" />
            <p>Start typing to search for creators and content</p>
          </div>
        ) : (
          <>
            {/* Creators Results */}
            {(activeFilter === 'all' || activeFilter === 'creators') && filteredCreators.length > 0 && (
              <section>
                <h3 className="text-lg font-semibold text-text mb-4">Creators</h3>
                <div className="space-y-3">
                  {filteredCreators.map((creator) => {
                    const user = mockUsers.find(u => u.farcasterId === creator.userId);
                    return (
                      <CreatorProfileCard 
                        key={creator.userId}
                        creator={creator}
                        user={user}
                        variant="compact"
                      />
                    );
                  })}
                </div>
              </section>
            )}

            {/* Content Results */}
            {(activeFilter === 'all' || activeFilter === 'content') && filteredContent.length > 0 && (
              <section>
                <h3 className="text-lg font-semibold text-text mb-4">Content</h3>
                <div className="space-y-6">
                  {filteredContent.map((content) => {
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
            )}

            {/* No Results */}
            {filteredCreators.length === 0 && filteredContent.length === 0 && (
              <div className="text-center py-12 text-text/60">
                <p>No results found for "{searchQuery}"</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default SearchPage;