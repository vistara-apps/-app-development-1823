import React, { useState } from 'react';
import { Plus, Upload, Link, Save } from 'lucide-react';

const BuilderView = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    contentType: 'image',
    embedUrl: '',
    channelName: '',
    creatorDescription: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
    
    // Reset form after showing success
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        title: '',
        description: '',
        contentType: 'image',
        embedUrl: '',
        channelName: '',
        creatorDescription: ''
      });
    }, 2000);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
          <Save className="w-8 h-8 text-bg" />
        </div>
        <h2 className="text-xl font-bold mb-2">Content Published!</h2>
        <p className="text-text/70">Your content is now live and ready to receive tips</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Builder Mode</h1>
        <p className="text-text/70">Create and publish your content</p>
      </div>

      {/* Creator Profile Setup */}
      <div className="card-surface p-6">
        <h3 className="text-lg font-semibold mb-4">Creator Profile</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Channel Name</label>
            <input
              type="text"
              placeholder="Your channel name"
              value={formData.channelName}
              onChange={(e) => handleChange('channelName', e.target.value)}
              className="w-full py-2 px-3 bg-surface rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              placeholder="Tell people about yourself..."
              value={formData.creatorDescription}
              onChange={(e) => handleChange('creatorDescription', e.target.value)}
              rows={3}
              className="w-full py-2 px-3 bg-surface rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      </div>

      {/* Content Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="card-surface p-6">
          <h3 className="text-lg font-semibold mb-4">New Content</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Title *</label>
              <input
                type="text"
                placeholder="Content title"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                required
                className="w-full py-2 px-3 bg-surface rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description *</label>
              <textarea
                placeholder="Describe your content..."
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                required
                rows={4}
                className="w-full py-2 px-3 bg-surface rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Content Type</label>
              <select
                value={formData.contentType}
                onChange={(e) => handleChange('contentType', e.target.value)}
                className="w-full py-2 px-3 bg-surface rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="image">Image</option>
                <option value="video">Video</option>
                <option value="article">Article</option>
                <option value="audio">Audio</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">External Link</label>
              <div className="relative">
                <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text/50" />
                <input
                  type="url"
                  placeholder="https://..."
                  value={formData.embedUrl}
                  onChange={(e) => handleChange('embedUrl', e.target.value)}
                  className="w-full pl-10 pr-3 py-2 bg-surface rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || !formData.title || !formData.description}
          className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-bg/30 border-t-bg rounded-full animate-spin"></div>
              <span>Publishing...</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              <span>Publish Content</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default BuilderView;