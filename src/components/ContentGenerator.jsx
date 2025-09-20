import React, { useState, useEffect } from 'react';
import { FileText, Search, TrendingUp, Users, Calendar, Loader2 } from 'lucide-react';
import { SkeletonContent } from './Skeleton';
import { generateSEOContent } from '../services/contentGenerator';

const ContentGenerator = ({ niche, userInputs }) => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState(0);

  useEffect(() => {
    const loadContent = async () => {
      setLoading(true);
      try {
        const contentData = await generateSEOContent(niche, userInputs);
        setContent(contentData);
      } catch (error) {
        console.error('Error generating content:', error);
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, [niche, userInputs]);

  if (loading) {
    return (
      <div className="space-y-4 animate-fade-in">
        <div className="flex items-center space-x-2 mb-6">
          <Loader2 className="w-5 h-5 animate-spin text-accent" />
          <h2 className="text-xl font-semibold">Generating SEO-optimized content...</h2>
        </div>
        <SkeletonContent />
      </div>
    );
  }

  if (!content) {
    return (
      <div className="text-center py-20">
        <p className="text-dark-text-secondary">Failed to generate content. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-dark-surface rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">SEO Content for {niche.name}</h1>
            <p className="text-dark-text-secondary">10 optimized articles to boost your visibility</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="text-2xl font-bold text-accent">{content.articles.length}</div>
            <div className="text-sm text-dark-text-secondary">Articles Generated</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-400">
              {content.articles.reduce((acc, article) => acc + article.wordCount, 0).toLocaleString()}
            </div>
            <div className="text-sm text-dark-text-secondary">Total Words</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-400">
              {content.articles.reduce((acc, article) => acc + article.keywords.length, 0)}
            </div>
            <div className="text-sm text-dark-text-secondary">Target Keywords</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="text-2xl font-bold text-purple-400">High</div>
            <div className="text-sm text-dark-text-secondary">SEO Potential</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Article List */}
        <div className="bg-dark-surface rounded-lg">
          <div className="p-4 border-b border-gray-700">
            <h2 className="text-lg font-semibold">Content Library</h2>
          </div>
          <div className="divide-y divide-gray-700">
            {content.articles.map((article, index) => (
              <button
                key={index}
                onClick={() => setSelectedArticle(index)}
                className={`w-full p-4 text-left hover:bg-gray-800/50 transition-colors ${
                  selectedArticle === index ? 'bg-gray-800' : ''
                }`}
              >
                <h3 className="font-medium mb-2 line-clamp-2">{article.title}</h3>
                <div className="flex items-center space-x-4 text-sm text-dark-text-secondary">
                  <span className="flex items-center">
                    <FileText className="w-4 h-4 mr-1" />
                    {article.wordCount} words
                  </span>
                  <span className="flex items-center">
                    <Search className="w-4 h-4 mr-1" />
                    {article.keywords.length} keywords
                  </span>
                </div>
                <div className="mt-2">
                  <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                    article.difficulty === 'Easy' ? 'bg-green-900 text-green-300' :
                    article.difficulty === 'Medium' ? 'bg-yellow-900 text-yellow-300' :
                    'bg-red-900 text-red-300'
                  }`}>
                    {article.difficulty}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Article Details */}
        <div className="lg:col-span-2 bg-dark-surface rounded-lg">
          {content.articles[selectedArticle] && (
            <>
              <div className="p-6 border-b border-gray-700">
                <h2 className="text-xl font-semibold mb-2">
                  {content.articles[selectedArticle].title}
                </h2>
                <p className="text-dark-text-secondary mb-4">
                  {content.articles[selectedArticle].metaDescription}
                </p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <span className="flex items-center text-dark-text-secondary">
                    <FileText className="w-4 h-4 mr-1" />
                    {content.articles[selectedArticle].wordCount} words
                  </span>
                  <span className="flex items-center text-dark-text-secondary">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    {content.articles[selectedArticle].difficulty} difficulty
                  </span>
                  <span className="flex items-center text-dark-text-secondary">
                    <Calendar className="w-4 h-4 mr-1" />
                    {content.articles[selectedArticle].timeToWrite}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Target Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    {content.articles[selectedArticle].keywords.map((keyword, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-800 rounded-full text-sm"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Article Outline</h3>
                  <div className="space-y-3">
                    {content.articles[selectedArticle].outline.map((section, index) => (
                      <div key={index} className="bg-gray-800 rounded-lg p-3">
                        <h4 className="font-medium">{section.heading}</h4>
                        <p className="text-sm text-dark-text-secondary mt-1">
                          {section.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Content Preview</h3>
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="prose prose-invert max-w-none">
                      <p className="text-dark-text-secondary leading-relaxed">
                        {content.articles[selectedArticle].preview}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button className="flex-1 bg-accent text-white py-2 px-4 rounded-md font-medium hover:bg-accent/90 transition-colors">
                    Generate Full Article
                  </button>
                  <button className="px-4 py-2 border border-gray-600 rounded-md hover:bg-gray-800 transition-colors">
                    Export Outline
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContentGenerator;