import React, { useState, useEffect } from 'react';
import { Activity, Server, Zap } from 'lucide-react';

export const UptimeIndicator: React.FC = () => {
  const [uptime, setUptime] = useState(0);
  const [status, setStatus] = useState<'online' | 'warning' | 'offline'>('online');

  useEffect(() => {
    // Generate initial uptime between 95-100%
    const initialUptime = 95 + Math.random() * 5;
    setUptime(initialUptime);

    // Simulate real-time uptime changes
    const interval = setInterval(() => {
      setUptime(prev => {
        const change = (Math.random() - 0.5) * 0.1; // Small random changes
        const newUptime = Math.max(95, Math.min(100, prev + change));
        
        // Update status based on uptime
        if (newUptime >= 99) {
          setStatus('online');
        } else if (newUptime >= 97) {
          setStatus('warning');
        } else {
          setStatus('offline');
        }
        
        return newUptime;
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = () => {
    switch (status) {
      case 'online':
        return 'text-emerald-600';
      case 'warning':
        return 'text-amber-600';
      case 'offline':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getStatusBg = () => {
    switch (status) {
      case 'online':
        return 'bg-emerald-50 border-emerald-200';
      case 'warning':
        return 'bg-amber-50 border-amber-200';
      case 'offline':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'online':
        return 'All Systems Operational';
      case 'warning':
        return 'Minor Issues Detected';
      case 'offline':
        return 'Service Degradation';
      default:
        return 'Status Unknown';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'online':
        return <Zap className="h-5 w-5" />;
      case 'warning':
        return <Activity className="h-5 w-5" />;
      case 'offline':
        return <Server className="h-5 w-5" />;
      default:
        return <Server className="h-5 w-5" />;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">System Status</h3>
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full border ${getStatusBg()} ${getStatusColor()}`}>
          {getStatusIcon()}
          <span className="text-sm font-medium">{getStatusText()}</span>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">System Uptime</span>
            <span className={`text-2xl font-bold ${getStatusColor()}`}>
              {uptime.toFixed(2)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${
                status === 'online'
                  ? 'bg-emerald-500'
                  : status === 'warning'
                  ? 'bg-amber-500'
                  : 'bg-red-500'
              }`}
              style={{ width: `${uptime}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
          <div className="text-center">
            <p className="text-2xl font-bold text-emerald-600">99.9%</p>
            <p className="text-xs text-gray-500">Last 30 days</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">24</p>
            <p className="text-xs text-gray-500">Days uptime</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">&lt; 1ms</p>
            <p className="text-xs text-gray-500">Response time</p>
          </div>
        </div>
      </div>
    </div>
  )
};