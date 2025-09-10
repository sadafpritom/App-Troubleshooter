import React, { useState, useMemo } from 'react';
import { Activity, Download } from 'lucide-react';
import { FileUpload } from './components/FileUpload';
import { StatsCards } from './components/StatsCards';
import { ErrorChart } from './components/ErrorChart';
import { LogTable } from './components/LogTable';
import { UptimeIndicator } from './components/UptimeIndicator';
import { LogEntry, LogStats } from './types/log';
import { generateMockLogs } from './utils/logParser';

function App() {
  const [logs, setLogs] = useState<LogEntry[]>(() => generateMockLogs());
  
  const stats: LogStats = useMemo(() => {
    const errorCount = logs.filter(log => log.level === 'error').length;
    const warningCount = logs.filter(log => log.level === 'warning').length;
    const infoCount = logs.filter(log => log.level === 'info').length;
    
    return {
      errors: errorCount,
      warnings: warningCount,
      info: infoCount,
      total: logs.length
    };
  }, [logs]);

  const handleLogsUploaded = (newLogs: LogEntry[]) => {
    setLogs(newLogs);
  };

  const loadMockData = () => {
    const mockLogs = generateMockLogs();
    setLogs(mockLogs);
  };

  const exportLogs = () => {
    const dataStr = JSON.stringify(logs, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `logs-export-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">App Health Monitor</h1>
                <p className="text-sm text-gray-500">Real-time application monitoring dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={loadMockData}
                className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium"
              >
                Load Sample Data
              </button>
              <button
                onClick={exportLogs}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Export Logs
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* File Upload Section */}
          <FileUpload onLogsUploaded={handleLogsUploaded} />

          {/* Stats Cards */}
          <StatsCards stats={stats} />

          {/* Charts and Status Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <ErrorChart logs={logs} />
            </div>
            <div className="lg:col-span-1">
              <UptimeIndicator />
            </div>
          </div>

          {/* Log Table */}
          <LogTable logs={logs} />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-500">
            <p>App Health Monitor Dashboard - Built with React, TypeScript, and Tailwind CSS</p>
            <p className="mt-1">Upload your log files or use sample data to explore the dashboard features</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;