
import React from 'react';
import { MapPinIcon } from './icons/MapPinIcon';
import { DataFlowIcon } from './icons/DataFlowIcon';

export const Header: React.FC = () => {
  return (
    <header className="bg-primary shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center">
        <div className="flex items-center space-x-2">
          <MapPinIcon className="h-8 w-8 text-accent-green" />
          <DataFlowIcon className="h-7 w-7 text-accent-green" />
        </div>
        <h1 className="text-2xl font-bold text-white ml-3 tracking-wide">
          MapLeads Pro
        </h1>
      </div>
    </header>
  );
};
