
import React, { useState } from 'react';
import type { SearchParams, ScrapingMode } from '../types';
import { BoltIcon } from './icons/BoltIcon';
import { BrainIcon } from './icons/BrainIcon';
import { LocationMarkerIcon } from './icons/LocationMarkerIcon';

interface ScraperFormProps {
  onScrape: (params: SearchParams) => void;
  isLoading: boolean;
  mode: ScrapingMode;
  setMode: (mode: ScrapingMode) => void;
  onUseLocation: () => void;
  geoError: string | null;
  hasCoordinates: boolean;
}

export const ScraperForm: React.FC<ScraperFormProps> = ({ onScrape, isLoading, mode, setMode, onUseLocation, geoError, hasCoordinates }) => {
  const [keyword, setKeyword] = useState('restaurants');
  const [location, setLocation] = useState('Austin, TX');
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim() || !location.trim()) {
      setFormError('Both business type and location are required.');
      return;
    }
    setFormError('');
    onScrape({ keyword, location });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {formError && <p className="text-red-500 text-sm">{formError}</p>}
      
      <div>
        <label htmlFor="keyword" className="block text-sm font-medium text-gray-700 mb-1">
          Business Type / Keyword
        </label>
        <input
          type="text"
          id="keyword"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="e.g., 'dentists', 'law firms'"
          className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          required
        />
      </div>

      <div>
        <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
          Location
        </label>
        <div className="relative">
          <input
            type="text"
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., 'New York, NY', '90210'"
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
            required
          />
          <button 
            type="button" 
            onClick={onUseLocation}
            title="Use my current location"
            className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-primary disabled:text-gray-300"
            disabled={isLoading}
          >
            <LocationMarkerIcon className="h-5 w-5" />
          </button>
        </div>
        {geoError && <p className="text-accent-amber text-xs mt-1">{geoError}</p>}
        {hasCoordinates && !geoError && <p className="text-accent-green text-xs mt-1">Current location captured. This will be used to improve search accuracy.</p>}
      </div>

      <div>
        <span className="block text-sm font-medium text-gray-700 mb-2">Scraping Mode</span>
        <div className="flex space-x-2">
            <button
              type="button"
              onClick={() => setMode('fast')}
              className={`flex-1 p-3 rounded-md border-2 transition-all duration-200 flex items-center justify-center space-x-2 ${mode === 'fast' ? 'border-primary bg-blue-50' : 'border-gray-300 bg-white hover:border-blue-400'}`}
            >
              <BoltIcon className={`h-5 w-5 ${mode === 'fast' ? 'text-primary' : 'text-gray-500'}`} />
              <div>
                <p className={`font-semibold ${mode === 'fast' ? 'text-primary' : 'text-gray-800'}`}>Fast</p>
                <p className="text-xs text-gray-500">Quick, standard results</p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setMode('pro')}
              className={`flex-1 p-3 rounded-md border-2 transition-all duration-200 flex items-center justify-center space-x-2 ${mode === 'pro' ? 'border-primary bg-blue-50' : 'border-gray-300 bg-white hover:border-blue-400'}`}
            >
              <BrainIcon className={`h-5 w-5 ${mode === 'pro' ? 'text-primary' : 'text-gray-500'}`} />
              <div>
                <p className={`font-semibold ${mode === 'pro' ? 'text-primary' : 'text-gray-800'}`}>Pro</p>
                <p className="text-xs text-gray-500">Deep, complex queries</p>
              </div>
            </button>
        </div>
      </div>
      
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-accent-green text-white font-bold py-3 px-4 rounded-md shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-300 flex items-center justify-center"
      >
        {isLoading ? 'Scraping...' : 'Start Scraping'}
      </button>
    </form>
  );
};
