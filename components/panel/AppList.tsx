import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../services/mockApi';
import { useStore } from '../../store/useStore';
import { Skeleton } from '../ui/Primitives';
import { ChevronRight, Box, RefreshCw, AlertCircle } from 'lucide-react';

export const AppList = () => {
  const { data: apps, isLoading, isError, refetch } = useQuery({
    queryKey: ['apps'],
    queryFn: api.fetchApps,
  });

  const { selectedAppId, setSelectedAppId } = useStore();

  if (isLoading) {
    return (
      <div className="p-4 space-y-3">
        <h2 className="font-semibold text-lg mb-4">Applications</h2>
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-20 w-full" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6 flex flex-col items-center justify-center text-center h-full text-muted-foreground">
        <AlertCircle size={32} className="mb-2 text-destructive" />
        <p className="mb-4">Failed to load apps.</p>
        <button 
          onClick={() => refetch()}
          className="text-sm text-primary underline hover:text-primary/80"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-card border-l border-border">
      <div className="p-4 border-b border-border flex justify-between items-center">
        <h2 className="font-semibold text-lg">Applications</h2>
        <button onClick={() => refetch()} className="text-muted-foreground hover:text-white transition-colors">
            <RefreshCw size={14} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        {apps?.map((app) => (
          <button
            key={app.id}
            onClick={() => setSelectedAppId(app.id)}
            className={`w-full text-left p-4 border-b border-border transition-colors hover:bg-accent/50 group flex items-center justify-between ${
              selectedAppId === app.id ? 'bg-accent border-l-2 border-l-primary' : ''
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded bg-secondary text-secondary-foreground group-hover:bg-background transition-colors`}>
                <Box size={18} />
              </div>
              <div>
                <div className="font-medium text-sm">{app.name}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{app.description}</div>
              </div>
            </div>
            <ChevronRight size={16} className={`text-muted-foreground ${selectedAppId === app.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`} />
          </button>
        ))}
      </div>
    </div>
  );
};
