import React, { useState, useEffect } from 'react';
import { FileText, Mail, Presentation, Globe, Download, Eye, Loader2 } from 'lucide-react';
import { SkeletonPlaybook } from './Skeleton';
import { generateMarketingAssets } from '../services/assetGenerator';

const AssetGenerator = ({ niche, userInputs }) => {
  const [assets, setAssets] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeAsset, setActiveAsset] = useState('landing-page');

  useEffect(() => {
    const loadAssets = async () => {
      setLoading(true);
      try {
        const assetData = await generateMarketingAssets(niche, userInputs);
        setAssets(assetData);
      } catch (error) {
        console.error('Error generating assets:', error);
      } finally {
        setLoading(false);
      }
    };

    loadAssets();
  }, [niche, userInputs]);

  if (loading) {
    return (
      <div className="space-y-4 animate-fade-in">
        <div className="flex items-center space-x-2 mb-6">
          <Loader2 className="w-5 h-5 animate-spin text-accent" />
          <h2 className="text-xl font-semibold">Generating your marketing assets...</h2>
        </div>
        <SkeletonPlaybook />
      </div>
    );
  }

  if (!assets) {
    return (
      <div className="text-center py-20">
        <p className="text-dark-text-secondary">Failed to generate assets. Please try again.</p>
      </div>
    );
  }

  const assetTypes = [
    { id: 'landing-page', label: 'Landing Page', icon: Globe, description: 'Complete landing page copy' },
    { id: 'email-sequence', label: 'Email Sequence', icon: Mail, description: '5-part nurture sequence' },
    { id: 'pitch-deck', label: 'Pitch Deck', icon: Presentation, description: 'Partner outreach deck' },
    { id: 'lead-capture', label: 'Lead Capture', icon: FileText, description: 'Form and follow-up copy' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-dark-surface rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Marketing Assets for {niche.name}</h1>
            <p className="text-dark-text-secondary">Ready-to-use marketing materials</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {assetTypes.map((type) => {
            const Icon = type.icon;
            return (
              <button
                key={type.id}
                onClick={() => setActiveAsset(type.id)}
                className={`p-4 rounded-lg text-left transition-colors ${
                  activeAsset === type.id
                    ? 'bg-accent text-white'
                    : 'bg-gray-800 hover:bg-gray-700'
                }`}
              >
                <Icon className="w-6 h-6 mb-2" />
                <h3 className="font-medium">{type.label}</h3>
                <p className="text-sm opacity-75">{type.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-dark-surface rounded-lg">
        <div className="border-b border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">
                {assetTypes.find(t => t.id === activeAsset)?.label}
              </h2>
              <p className="text-dark-text-secondary">
                {assetTypes.find(t => t.id === activeAsset)?.description}
              </p>
            </div>
            <div className="flex space-x-2">
              <button className="flex items-center space-x-2 px-4 py-2 bg-gray-700 rounded-md hover:bg-gray-600 transition-colors">
                <Eye className="w-4 h-4" />
                <span>Preview</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-accent rounded-md hover:bg-accent/90 transition-colors text-white">
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          {activeAsset === 'landing-page' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Hero Section</h3>
                <div className="bg-gray-800 rounded-lg p-4">
                  <h4 className="text-xl font-bold mb-2">{assets.landingPage.hero.headline}</h4>
                  <p className="text-dark-text-secondary mb-4">{assets.landingPage.hero.subheadline}</p>
                  <button className="bg-accent text-white px-6 py-2 rounded-md">
                    {assets.landingPage.hero.cta}
                  </button>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-3">Value Propositions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {assets.landingPage.valueProps.map((prop, index) => (
                    <div key={index} className="bg-gray-800 rounded-lg p-4">
                      <h4 className="font-medium mb-2">{prop.title}</h4>
                      <p className="text-sm text-dark-text-secondary">{prop.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Social Proof</h3>
                <div className="bg-gray-800 rounded-lg p-4">
                  <blockquote className="italic text-dark-text-secondary">
                    "{assets.landingPage.socialProof.testimonial}"
                  </blockquote>
                  <cite className="text-sm text-accent mt-2 block">
                    - {assets.landingPage.socialProof.author}
                  </cite>
                </div>
              </div>
            </div>
          )}

          {activeAsset === 'email-sequence' && (
            <div className="space-y-6">
              {assets.emailSequence.map((email, index) => (
                <div key={index} className="bg-gray-800 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold">Email {index + 1}: {email.subject}</h3>
                    <span className="text-sm text-dark-text-secondary">Send on Day {email.day}</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-dark-text-secondary">Subject Line:</span>
                      <p className="font-medium">{email.subject}</p>
                    </div>
                    <div>
                      <span className="text-sm text-dark-text-secondary">Preview Text:</span>
                      <p className="text-sm">{email.preview}</p>
                    </div>
                    <div>
                      <span className="text-sm text-dark-text-secondary">Body:</span>
                      <div className="text-sm text-dark-text-secondary whitespace-pre-line">
                        {email.body}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeAsset === 'pitch-deck' && (
            <div className="space-y-6">
              {assets.pitchDeck.slides.map((slide, index) => (
                <div key={index} className="bg-gray-800 rounded-lg p-4">
                  <h3 className="font-semibold mb-3">Slide {index + 1}: {slide.title}</h3>
                  <div className="space-y-2">
                    {slide.content.map((point, pointIndex) => (
                      <p key={pointIndex} className="text-sm text-dark-text-secondary">
                        • {point}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeAsset === 'lead-capture' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Lead Magnet</h3>
                <div className="bg-gray-800 rounded-lg p-4">
                  <h4 className="font-medium mb-2">{assets.leadCapture.leadMagnet.title}</h4>
                  <p className="text-dark-text-secondary">{assets.leadCapture.leadMagnet.description}</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Form Copy</h3>
                <div className="bg-gray-800 rounded-lg p-4">
                  <h4 className="font-medium mb-2">{assets.leadCapture.form.headline}</h4>
                  <p className="text-dark-text-secondary mb-4">{assets.leadCapture.form.description}</p>
                  <div className="space-y-2">
                    <input type="text" placeholder="Your Name" className="w-full p-2 bg-gray-700 rounded" disabled />
                    <input type="email" placeholder="Your Email" className="w-full p-2 bg-gray-700 rounded" disabled />
                    <button className="w-full bg-accent text-white p-2 rounded">
                      {assets.leadCapture.form.buttonText}
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Thank You Page</h3>
                <div className="bg-gray-800 rounded-lg p-4">
                  <h4 className="font-medium mb-2">{assets.leadCapture.thankYou.headline}</h4>
                  <p className="text-dark-text-secondary">{assets.leadCapture.thankYou.message}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AssetGenerator;