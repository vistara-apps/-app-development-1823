import React, { useState } from 'react';
import { Search, Trending, Clock, Zap } from 'lucide-react';
import ContentCard from '../components/ContentCard';
import CreatorProfileCard from '../components/CreatorProfileCard';
import { mockContent, mockCreators } from '../data/mockData';

const DiscoverView = () => {
  const [activeTab, setActiveTab] = useState('content');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredContent = mockContent.filter(content =>
    content.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    content.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCreators = mockCreators.filter(creator =>
    creator.channelName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    creator.farcasterId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Discover Amazing Content</h1>
        <p className="text-text/70">Find creators and content worth supporting</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text/50" />
        <input
          type="text"
          placeholder="Search creators or content..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-surface rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Tabs */}
      <div className="flex bg-surface rounded-lg p-1">
        <button
          onClick={() => setActiveTab('content')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md transition-colors ${
            activeTab === 'content'
              ? 'bg-primary text-bg font-medium'
              : 'text-text/70 hover:text-text'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>Content</span>
        </button>
        <button
          onClick={() => setActiveTab('creators')}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md transition-colors ${
            activeTab === 'creators'
              ? 'bg-primary text-bg font-medium'
              : 'text-text/70 hover:text-text'
          }`}
        >
          <Trending className="w-4 h-4" />
          <span>Creators</span>
        </button>
      </div>

      {/* Content */}
      <div className="space-y-4">
        {activeTab === 'content' ? (
          filteredContent.length > 0 ? (
            filteredContent.map(content => (
              <ContentCard key={content.id} content={content} variant="tipable" />
            ))
          ) : (
            <div className="text-center py-12">
              <Clock className="w-12 h-12 text-text/30 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No content found</h3>
              <p className="text-text/70">Try adjusting your search terms</p>
            </div>
          )
        ) : (
          filteredCreators.length > 0 ? (
            filteredCreators.map(creator => (
              <CreatorProfileCard key={creator.id} creator={creator} variant="compact" />
            ))
          ) : (
            <div className="text-center py-12">
              <Clock className="w-12 h-12 text-text/30 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No creators found</h3>
              <p className="text-text/70">Try adjusting your search terms</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default DiscoverView;