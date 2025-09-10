import React, { useCallback, useState } from 'react';
import { Upload, File, AlertCircle } from 'lucide-react';
import { LogEntry } from '../types/log';
import { parseCSVLog, parseJSONLog } from '../utils/logParser';

interface FileUploadProps {
  onLogsUploaded: (logs: LogEntry[]) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onLogsUploaded }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const processFile = useCallback(async (file: File) => {
    setIsProcessing(true);
    setError(null);

    try {
      const content = await file.text();
      let logs: LogEntry[] = [];

      if (file.name.toLowerCase().endsWith('.csv')) {
        logs = parseCSVLog(content);
      } else if (file.name.toLowerCase().endsWith('.json')) {
        logs = parseJSONLog(content);
      } else {
        throw new Error('Unsupported file format. Please upload CSV or JSON files.');
      }

      if (logs.length === 0) {
        throw new Error('No valid log entries found in the file.');
      }

      onLogsUploaded(logs);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process file');
    } finally {
      setIsProcessing(false);
    }
  }, [onLogsUploaded]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const logFile = files.find(file => 
      file.name.toLowerCase().endsWith('.csv') || 
      file.name.toLowerCase().endsWith('.json')
    );

    if (logFile) {
      processFile(logFile);
    } else {
      setError('Please upload a CSV or JSON file');
    }
  }, [processFile]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  }, [processFile]);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Upload className="h-5 w-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">Upload Log Files</h3>
      </div>

      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging
            ? 'border-blue-400 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        {isProcessing ? (
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-2 text-gray-600">Processing file...</span>
          </div>
        ) : (
          <>
            <File className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-lg text-gray-600 mb-2">
              Drag and drop your log files here
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Supports CSV and JSON formats
            </p>
            <label className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors">
              <Upload className="h-4 w-4 mr-2" />
              Browse Files
              <input
                type="file"
                className="hidden"
                accept=".csv,.json"
                onChange={handleFileSelect}
              />
            </label>
          </>
        )}
      </div>

      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
          <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-800">Upload Error</p>
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </div>
      )}
    </div>
  );
};