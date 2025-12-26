import { useState } from 'react';
import { Info, FileText, Cpu, Database, Server, Copy, AlertCircle, Loader2 } from 'lucide-react';

interface ResultBlockProps {
  title: string;
  buttonLabel: string;
  icon: 'info' | 'file' | 'cpu' | 'database' | 'server';
  fetchData: () => Promise<string>;
}

type ResultState = 'empty' | 'loading' | 'success' | 'error';

export function ResultBlock({ title, buttonLabel, icon, fetchData }: ResultBlockProps) {
  const [state, setState] = useState<ResultState>('empty');
  const [data, setData] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const icons = {
    info: Info,
    file: FileText,
    cpu: Cpu,
    database: Database,
    server: Server
  };

  const Icon = icons[icon];

  const handleFetch = async () => {
    setState('loading');
    setError('');
    
    try {
      const result = await fetchData();
      setData(result);
      setState('success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setState('error');
    }
  };

  const handleCopy = async () => {
    if (data) {
      await navigator.clipboard.writeText(data);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div>
      {/* Header Row */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Icon className="size-5 text-gray-600" />
          <h3 className="text-gray-900">{title}</h3>
        </div>
        <button
          onClick={handleFetch}
          disabled={state === 'loading'}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
        >
          {state === 'loading' ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              <span>Loading…</span>
            </>
          ) : (
            buttonLabel
          )}
        </button>
      </div>

      {/* Output Panel */}
      <div className="relative border border-gray-300 rounded-lg bg-gray-50 min-h-[140px]">
        {state === 'empty' && (
          <div className="p-4 text-gray-500">
            No data yet.
          </div>
        )}

        {state === 'loading' && (
          <div className="p-4 flex items-center gap-3 text-gray-600">
            <Loader2 className="size-5 animate-spin" />
            <span>Fetching data...</span>
          </div>
        )}

        {state === 'error' && (
          <div className="p-4 flex items-start gap-3 text-red-700">
            <AlertCircle className="size-5 flex-shrink-0 mt-0.5" />
            <div>
              <p>Error</p>
              <p className="text-red-600 mt-1">{error}</p>
            </div>
          </div>
        )}

        {state === 'success' && (
          <>
            <div className="p-4 font-mono text-gray-800 whitespace-pre-wrap">
              {data}
            </div>
            <button
              onClick={handleCopy}
              className="absolute top-3 right-3 p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded transition-colors"
              title="Copy to clipboard"
            >
              <Copy className="size-4" />
              {copied && (
                <span className="absolute -bottom-8 right-0 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap">
                  Copied!
                </span>
              )}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
