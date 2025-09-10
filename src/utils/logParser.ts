import { LogEntry } from '../types/log';

export const parseCSVLog = (content: string): LogEntry[] => {
  const lines = content.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  
  return lines.slice(1).map((line, index) => {
    const values = line.split(',').map(v => v.trim().replace(/^"(.*)"$/, '$1'));
    const entry: any = {};
    
    headers.forEach((header, i) => {
      entry[header] = values[i] || '';
    });
    
    return {
      id: `csv-${index}`,
      timestamp: entry.timestamp || entry.time || new Date().toISOString(),
      level: (entry.level || entry.severity || 'info').toLowerCase() as 'error' | 'warning' | 'info',
      message: entry.message || entry.msg || entry.description || 'No message',
      source: entry.source || entry.service || entry.component,
      details: entry.details || entry.stack || entry.error
    };
  });
};

export const parseJSONLog = (content: string): LogEntry[] => {
  try {
    const data = JSON.parse(content);
    const logs = Array.isArray(data) ? data : [data];
    
    return logs.map((log, index) => ({
      id: log.id || `json-${index}`,
      timestamp: log.timestamp || log.time || log.date || new Date().toISOString(),
      level: (log.level || log.severity || log.type || 'info').toLowerCase() as 'error' | 'warning' | 'info',
      message: log.message || log.msg || log.description || log.text || 'No message',
      source: log.source || log.service || log.component || log.app,
      details: log.details || log.stack || log.error || log.stackTrace
    }));
  } catch (error) {
    throw new Error('Invalid JSON format');
  }
};

export const generateMockLogs = (): LogEntry[] => {
  const levels: Array<'error' | 'warning' | 'info'> = ['error', 'warning', 'info'];
  const sources = ['auth-service', 'user-api', 'payment-gateway', 'notification-service', 'database'];
  const messages = {
    error: [
      'Database connection failed',
      'Authentication token expired',
      'Payment processing failed',
      'Internal server error occurred',
      'Failed to send notification'
    ],
    warning: [
      'High memory usage detected',
      'API response time exceeded threshold',
      'Cache miss rate above normal',
      'Deprecated API endpoint used',
      'SSL certificate expires soon'
    ],
    info: [
      'User logged in successfully',
      'Payment processed successfully',
      'Email notification sent',
      'Cache refreshed',
      'System health check passed'
    ]
  };

  const logs: LogEntry[] = [];
  const now = new Date();

  for (let i = 0; i < 100; i++) {
    const level = levels[Math.floor(Math.random() * levels.length)];
    const source = sources[Math.floor(Math.random() * sources.length)];
    const message = messages[level][Math.floor(Math.random() * messages[level].length)];
    const timestamp = new Date(now.getTime() - Math.random() * 7 * 24 * 60 * 60 * 1000);

    logs.push({
      id: `mock-${i}`,
      timestamp: timestamp.toISOString(),
      level,
      message,
      source,
      details: level === 'error' ? 'Stack trace details...' : undefined
    });
  }

  return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};