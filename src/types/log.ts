export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'error' | 'warning' | 'info';
  message: string;
  source?: string;
  details?: string;
}

export interface LogStats {
  errors: number;
  warnings: number;
  info: number;
  total: number;
}

export interface ChartDataPoint {
  time: string;
  errors: number;
  warnings: number;
}