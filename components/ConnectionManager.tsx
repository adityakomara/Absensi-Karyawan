import React, { useRef } from 'react';
import { SyncIcon, UploadIcon } from './Icons';

interface ConnectionManagerProps {
  ipAddress: string;
  setIpAddress: (ip: string) => void;
  onSync: () => void;
  onFileImport: (file: File) => void;
  isLoading: boolean;
}

const ConnectionManager: React.FC<ConnectionManagerProps> = ({ ipAddress, setIpAddress, onSync, onFileImport, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSync();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileImport(file);
      // Reset file input to allow re-uploading the same file
      if (e.target) e.target.value = '';
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-end gap-4">
      <div className="w-full sm:w-auto sm:flex-1">
        <label htmlFor="ip-address" className="block text-sm font-medium text-gray-700 mb-1">
          Alamat IP Mesin Absensi
        </label>
        <input
          type="text"
          id="ip-address"
          value={ipAddress}
          onChange={(e) => setIpAddress(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          placeholder="e.g., 192.168.1.201"
          disabled={isLoading}
        />
      </div>
      <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-2">
         <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept=".csv"
          disabled={isLoading}
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading}
          className="w-full inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          <UploadIcon />
          Import CSV
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Memproses...
            </>
          ) : (
            <>
              <SyncIcon />
              Sinkronisasi Data
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default ConnectionManager;
