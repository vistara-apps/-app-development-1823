import React, { useState } from 'react';
import { Upload, Image, Music, FileText } from 'lucide-react';
import ButtonPrimary from '../components/ButtonPrimary';

const CreatePage = () => {
  const [contentForm, setContentForm] = useState({
    title: '',
    description: '',
    contentType: 'image',
    contentUrl: '',
    embedUrl: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCreated, setIsCreated] = useState(false);

  const contentTypes = [
    { id: 'image', label: 'Image', icon: Image },
    { id: 'audio', label: 'Audio', icon: Music },
    { id: 'text', label: 'Article', icon: FileText },
  ];

  const handleInputChange = (field, value) => {
    setContentForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate content creation
    setTimeout(() => {
      setIsSubmitting(false);
      setIsCreated(true);
      
      // Reset form after success message
      setTimeout(() => {
        setIsCreated(false);
        setContentForm({
          title: '',
          description: '',
          contentType: 'image',
          contentUrl: '',
          embedUrl: ''
        });
      }, 3000);
    }, 2000);
  };

  const isFormValid = contentForm.title && contentForm.description && contentForm.contentUrl;

  if (isCreated) {
    return (
      <div className="max-w-screen-md mx-auto px-6 py-12">
        <div className="text-center space-y-4 animate-fade-in">
          <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto">
            <Upload className="text-accent" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-text">Content Created!</h2>
          <p className="text-text/70">
            Your content has been published and is now available for tipping.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-screen-md mx-auto px-6 py-6">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-text mb-2">Create Content</h1>
          <p className="text-text/70">
            Share your work and start receiving tips from your audience.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Content Type Selection */}
          <div>
            <label className="block text-sm font-medium text-text mb-3">
              Content Type
            </label>
            <div className="grid grid-cols-3 gap-3">
              {contentTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => handleInputChange('contentType', type.id)}
                    className={`p-4 rounded-lg border transition-all ${
                      contentForm.contentType === type.id
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-surface bg-surface text-text hover:border-primary/50'
                    }`}
                  >
                    <Icon size={24} className="mx-auto mb-2" />
                    <span className="text-sm font-medium">{type.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Title *
            </label>
            <input
              type="text"
              value={contentForm.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              placeholder="Give your content a catchy title"
              className="w-full p-3 bg-surface rounded-lg text-text placeholder-text/50 focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Description *
            </label>
            <textarea
              value={contentForm.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe your content and what makes it special"
              rows={4}
              className="w-full p-3 bg-surface rounded-lg text-text placeholder-text/50 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              required
            />
          </div>

          {/* Content URL */}
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Content URL *
            </label>
            <input
              type="url"
              value={contentForm.contentUrl}
              onChange={(e) => handleInputChange('contentUrl', e.target.value)}
              placeholder="https://example.com/your-content"
              className="w-full p-3 bg-surface rounded-lg text-text placeholder-text/50 focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          {/* Embed URL (Optional) */}
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Embed URL (Optional)
            </label>
            <input
              type="url"
              value={contentForm.embedUrl}
              onChange={(e) => handleInputChange('embedUrl', e.target.value)}
              placeholder="https://opensea.io/assets/..."
              className="w-full p-3 bg-surface rounded-lg text-text placeholder-text/50 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <p className="text-xs text-text/60 mt-1">
              Link to marketplace, platform, or detailed view
            </p>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <ButtonPrimary
              type="submit"
              disabled={!isFormValid || isSubmitting}
              className="w-full py-3"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-bg/30 border-t-bg rounded-full animate-spin"></div>
                  <span>Creating...</span>
                </div>
              ) : (
                <>
                  <Upload size={20} className="mr-2" />
                  Publish Content
                </>
              )}
            </ButtonPrimary>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePage;