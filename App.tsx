
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ScraperForm } from './components/ScraperForm';
import { ResultsTable } from './components/ResultsTable';
import { LoadingSpinner } from './components/LoadingSpinner';
import { scrapeMapData } from './services/geminiService';
import type { BusinessData, SearchParams, ScrapingMode, GroundingSource } from './types';
import { useGeolocation } from './hooks/useGeolocation';

const App: React.FC = () => {
  const [results, setResults] = useState<BusinessData[]>([]);
  const [sources, setSources] = useState<GroundingSource[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<ScrapingMode>('fast');
  
  const { coordinates, error: geoError, getLocation } = useGeolocation();

  const handleScrape = useCallback(async (params: SearchParams) => {
    setIsLoading(true);
    setError(null);
    setResults([]);
    setSources([]);
    try {
      const { data, sources: apiSources } = await scrapeMapData({
        ...params,
        mode,
        coordinates,
      });
      setResults(data);
      setSources(apiSources);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(`An error occurred: ${err.message}`);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [mode, coordinates]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto bg-secondary shadow-lg rounded-xl overflow-hidden">
          <div className="p-6 md:p-8">
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">Turn Google Maps into your Lead Engine</h1>
            <p className="text-gray-600 mb-8">Enter a business type and location to start building your targeted lead list.</p>
            
            <ScraperForm 
              onScrape={handleScrape} 
              isLoading={isLoading} 
              mode={mode}
              setMode={setMode}
              onUseLocation={getLocation}
              geoError={geoError}
              hasCoordinates={!!coordinates}
            />
          </div>
          
          {isLoading && <LoadingSpinner />}
          
          {error && (
            <div className="p-6 md:p-8">
              <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4" role="alert">
                <p className="font-bold">Error</p>
                <p>{error}</p>
              </div>
            </div>
          )}

          {results.length > 0 && !isLoading && (
            <div className="p-0 md:p-8 md:pt-0">
               <ResultsTable data={results} />
            </div>
          )}

          {sources.length > 0 && !isLoading && (
            <div className="px-6 md:px-8 pb-8">
              <h3 className="text-lg font-semibold text-primary mb-2">Data Sources</h3>
              <ul className="list-disc list-inside text-sm space-y-1">
                {sources.map((source, index) => (
                  <li key={index}>
                    <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline" title={source.uri}>
                      {source.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <footer className="text-center text-gray-500 mt-8 text-sm">
          <p>MapLeads Pro - Empowering your outreach.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
