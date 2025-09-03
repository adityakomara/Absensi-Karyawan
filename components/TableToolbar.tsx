import React from 'react';
import { DownloadIcon } from './Icons';

interface TableToolbarProps {
  onExport: () => void;
  isLoading: boolean;
  hasData: boolean;
}

const TableToolbar: React.FC<TableToolbarProps> = ({ onExport, isLoading, hasData }) => {
  return (
    <div className="p-4 bg-white border-b border-gray-200 sm:flex sm:items-center sm:justify-between">
      <h3 className="text-lg font-semibold text-gray-800">Detail Absensi Harian</h3>
      <button
        onClick={onExport}
        disabled={isLoading || !hasData}
        className="mt-2 sm:mt-0 w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        <DownloadIcon />
        Ekspor ke CSV
      </button>
    </div>
  );
};

export default TableToolbar;