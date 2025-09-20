import React, { useState } from 'react';
import { Search, MapPin, DollarSign, User, TrendingUp, Users, Star, Globe, Menu, X } from 'lucide-react';
import NicheDiscovery from './components/NicheDiscovery';
import PlaybookGenerator from './components/PlaybookGenerator';
import AssetGenerator from './components/AssetGenerator';
import ContentGenerator from './components/ContentGenerator';
import { ToastProvider } from './components/Toast';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  const [currentView, setCurrentView] = useState('discovery');
  const [selectedNiche, setSelectedNiche] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userInputs, setUserInputs] = useState({
    city: '',
    budget: '',
    skills: ''
  });

  const handleNicheSelect = (niche) => {
    setSelectedNiche(niche);
    setCurrentView('playbook');
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
  };

  return (
    <ErrorBoundary>
      <ToastProvider>
        <div className="min-h-screen bg-dark-bg text-dark-text-primary">
      {/* Header */}
      <header className="border-b border-gray-800 bg-dark-surface sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-md flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-200">
                <TrendingUp className="w-5 h-5 text-white animate-bounce-subtle" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                NicheNavigator
              </h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">
              <button
                onClick={() => handleViewChange('discovery')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'discovery' 
                    ? 'bg-primary text-white' 
                    : 'text-dark-text-secondary hover:text-dark-text-primary'
                }`}
              >
                Discover Niches
              </button>
              <button
                onClick={() => handleViewChange('playbook')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'playbook' 
                    ? 'bg-primary text-white' 
                    : 'text-dark-text-secondary hover:text-dark-text-primary'
                }`}
                disabled={!selectedNiche}
              >
                Playbook
              </button>
              <button
                onClick={() => handleViewChange('assets')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'assets' 
                    ? 'bg-primary text-white' 
                    : 'text-dark-text-secondary hover:text-dark-text-primary'
                }`}
                disabled={!selectedNiche}
              >
                Marketing Assets
              </button>
              <button
                onClick={() => handleViewChange('content')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'content' 
                    ? 'bg-primary text-white' 
                    : 'text-dark-text-secondary hover:text-dark-text-primary'
                }`}
                disabled={!selectedNiche}
              >
                Content
              </button>
            </nav>

            <div className="flex items-center space-x-3">
              <span className="hidden sm:block text-sm text-dark-text-secondary">Free Tier</span>
              <button className="hidden sm:block bg-gradient-to-r from-accent to-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:from-accent/90 hover:to-primary/90 hover:shadow-lg hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-dark-surface">
                Upgrade to Pro
              </button>
              
              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-dark-text-secondary hover:text-dark-text-primary hover:bg-gray-800 hover:scale-110 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-dark-surface"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <>
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden animate-fade-in"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="md:hidden border-t border-gray-800 bg-dark-surface animate-slide-down relative z-50 shadow-2xl">
            <div className="max-w-6xl mx-auto px-4 py-4 space-y-2">
              <button
                onClick={() => handleViewChange('discovery')}
                className={`w-full text-left px-3 py-3 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'discovery' 
                    ? 'bg-primary text-white' 
                    : 'text-dark-text-secondary hover:text-dark-text-primary hover:bg-gray-800'
                }`}
              >
                Discover Niches
              </button>
              <button
                onClick={() => handleViewChange('playbook')}
                className={`w-full text-left px-3 py-3 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'playbook' 
                    ? 'bg-primary text-white' 
                    : 'text-dark-text-secondary hover:text-dark-text-primary hover:bg-gray-800'
                } ${!selectedNiche ? 'opacity-50 cursor-not-allowed' : ''}`}
                disabled={!selectedNiche}
              >
                Playbook {!selectedNiche && '(Select a niche first)'}
              </button>
              <button
                onClick={() => handleViewChange('assets')}
                className={`w-full text-left px-3 py-3 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'assets' 
                    ? 'bg-primary text-white' 
                    : 'text-dark-text-secondary hover:text-dark-text-primary hover:bg-gray-800'
                } ${!selectedNiche ? 'opacity-50 cursor-not-allowed' : ''}`}
                disabled={!selectedNiche}
              >
                Marketing Assets {!selectedNiche && '(Select a niche first)'}
              </button>
              <button
                onClick={() => handleViewChange('content')}
                className={`w-full text-left px-3 py-3 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'content' 
                    ? 'bg-primary text-white' 
                    : 'text-dark-text-secondary hover:text-dark-text-primary hover:bg-gray-800'
                } ${!selectedNiche ? 'opacity-50 cursor-not-allowed' : ''}`}
                disabled={!selectedNiche}
              >
                Content {!selectedNiche && '(Select a niche first)'}
              </button>
              
              <div className="border-t border-gray-700 pt-4 mt-4">
                <div className="flex flex-col space-y-3">
                  <span className="text-sm text-dark-text-secondary px-3">Free Tier</span>
                  <button className="w-full bg-gradient-to-r from-accent to-primary text-white px-4 py-3 rounded-md text-sm font-medium hover:from-accent/90 hover:to-primary/90 hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-dark-surface">
                    Upgrade to Pro
                  </button>
                </div>
              </div>
            </div>
            </div>
          </>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {currentView === 'discovery' && (
          <NicheDiscovery 
            onNicheSelect={handleNicheSelect}
            userInputs={userInputs}
            setUserInputs={setUserInputs}
          />
        )}
        
        {currentView === 'playbook' && selectedNiche && (
          <PlaybookGenerator 
            niche={selectedNiche}
            userInputs={userInputs}
          />
        )}
        
        {currentView === 'assets' && selectedNiche && (
          <AssetGenerator 
            niche={selectedNiche}
            userInputs={userInputs}
          />
        )}
        
        {currentView === 'content' && selectedNiche && (
          <ContentGenerator 
            niche={selectedNiche}
            userInputs={userInputs}
          />
        )}
      </main>
        </div>
      </ToastProvider>
    </ErrorBoundary>
  );
}

export default App;