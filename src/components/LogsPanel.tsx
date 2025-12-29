import { AlertCircle, CheckCircle, Info } from 'lucide-react';
import { LogEntry } from '../types';

interface LogsPanelProps {
  logs: LogEntry[];
}

export function LogsPanel({ logs }: LogsPanelProps) {
  const getIcon = (type: LogEntry['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle size={16} className="text-green-600" />;
      case 'error':
        return <AlertCircle size={16} className="text-red-600" />;
      default:
        return <Info size={16} className="text-blue-600" />;
    }
  };

  const getTextColor = (type: LogEntry['type']) => {
    switch (type) {
      case 'success':
        return 'text-green-700';
      case 'error':
        return 'text-red-700';
      default:
        return 'text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Execution Logs</h3>
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {logs.length === 0 ? (
          <p className="text-gray-500 text-sm italic">No logs yet. Process a transaction to see logs.</p>
        ) : (
          logs.map((log, index) => (
            <div key={index} className="flex items-start gap-2 text-sm">
              <div className="mt-0.5">{getIcon(log.type)}</div>
              <div className="flex-1">
                <span className="text-gray-500 text-xs">{log.timestamp}</span>
                <p className={getTextColor(log.type)}>{log.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
