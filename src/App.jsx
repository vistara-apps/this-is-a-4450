import React, { useState } from 'react';
import { Search, MapPin, DollarSign, User, TrendingUp, Users, Star, Globe } from 'lucide-react';
import NicheDiscovery from './components/NicheDiscovery';
import PlaybookGenerator from './components/PlaybookGenerator';
import AssetGenerator from './components/AssetGenerator';
import ContentGenerator from './components/ContentGenerator';

function App() {
  const [currentView, setCurrentView] = useState('discovery');
  const [selectedNiche, setSelectedNiche] = useState(null);
  const [userInputs, setUserInputs] = useState({
    city: '',
    budget: '',
    skills: ''
  });

  const handleNicheSelect = (niche) => {
    setSelectedNiche(niche);
    setCurrentView('playbook');
  };

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text-primary">
      {/* Header */}
      <header className="border-b border-gray-800 bg-dark-surface">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold">NicheNavigator</h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <button
                onClick={() => setCurrentView('discovery')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === 'discovery' 
                    ? 'bg-primary text-white' 
                    : 'text-dark-text-secondary hover:text-dark-text-primary'
                }`}
              >
                Discover Niches
              </button>
              <button
                onClick={() => setCurrentView('playbook')}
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
                onClick={() => setCurrentView('assets')}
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
                onClick={() => setCurrentView('content')}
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
              <span className="text-sm text-dark-text-secondary">Free Tier</span>
              <button className="bg-accent text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-accent/90 transition-colors">
                Upgrade to Pro
              </button>
            </div>
          </div>
        </div>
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
  );
}

export default App;