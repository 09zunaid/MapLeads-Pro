
import React from 'react';
import type { BusinessData } from '../types';
import { exportToCSV, exportToJSON } from '../utils/export';

interface ResultsTableProps {
  data: BusinessData[];
}

export const ResultsTable: React.FC<ResultsTableProps> = ({ data }) => {
  if (data.length === 0) {
    return (
        <div className="text-center p-8">
            <p className="text-gray-500">No results to display yet. Start a new scrape to see data here.</p>
        </div>
    );
  }
  
  const headers = ['Business Name', 'Address', 'Phone', 'Website', 'Rating', 'Reviews'];

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-4 px-8 md:px-0">
        <h2 className="text-xl font-bold text-primary">Scraped Results ({data.length})</h2>
        <div className="flex space-x-2">
          <button onClick={() => exportToCSV(data)} className="px-3 py-1.5 text-sm font-medium text-primary bg-blue-100 border border-blue-200 rounded-md hover:bg-blue-200 transition-colors">Export CSV</button>
          <button onClick={() => exportToJSON(data)} className="px-3 py-1.5 text-sm font-medium text-primary bg-blue-100 border border-blue-200 rounded-md hover:bg-blue-200 transition-colors">Export JSON</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {headers.map((header) => (
                <th key={header} scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.businessName || 'N/A'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.address || 'N/A'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.phone || 'N/A'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {item.website ? (
                    <a href={item.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      {item.website}
                    </a>
                  ) : 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.rating !== null ? item.rating.toFixed(1) : 'N/A'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.reviewCount !== null ? item.reviewCount.toLocaleString() : 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
