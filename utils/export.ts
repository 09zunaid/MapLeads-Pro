
import type { BusinessData } from '../types';

function downloadFile(filename: string, content: string, mimeType: string) {
  const element = document.createElement('a');
  const file = new Blob([content], { type: mimeType });
  element.href = URL.createObjectURL(file);
  element.download = filename;
  document.body.appendChild(element); // Required for this to work in FireFox
  element.click();
  document.body.removeChild(element);
}

export const exportToCSV = (data: BusinessData[]) => {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  const csvRows = [
    headers.join(','), // header row
    ...data.map(row => 
      headers.map(fieldName => {
        const value = row[fieldName as keyof BusinessData];
        const stringValue = value === null ? '' : String(value);
        // Escape commas and quotes
        const escapedValue = stringValue.includes(',') || stringValue.includes('"') ? `"${stringValue.replace(/"/g, '""')}"` : stringValue;
        return escapedValue;
      }).join(',')
    )
  ];
  
  const csvContent = csvRows.join('\n');
  downloadFile('mapleads-pro-export.csv', csvContent, 'text/csv;charset=utf-8;');
};

export const exportToJSON = (data: BusinessData[]) => {
  if (data.length === 0) return;
  
  const jsonContent = JSON.stringify(data, null, 2);
  downloadFile('mapleads-pro-export.json', jsonContent, 'application/json;charset=utf-8;');
};
