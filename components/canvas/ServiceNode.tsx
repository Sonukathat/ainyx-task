import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Server, Database, Activity, Cpu } from 'lucide-react';
import { ServiceNodeData, NodeStatus } from '../../types';

const statusColors: Record<NodeStatus, string> = {
  Healthy: 'bg-green-500',
  Degraded: 'bg-yellow-500',
  Down: 'bg-red-500',
};

const ServiceNode = ({ data, selected }: NodeProps<ServiceNodeData>) => {
  // Determine icon based on label for visual variety
  const Icon = data.label.toLowerCase().includes('db') || data.label.toLowerCase().includes('postgres') 
    ? Database 
    : Server;

  return (
    <div className={`w-64 shadow-lg rounded-xl border bg-card transition-all duration-200 ${selected ? 'border-primary ring-2 ring-primary/20' : 'border-border'}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-border bg-muted/30 rounded-t-xl">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-md bg-secondary text-secondary-foreground`}>
            <Icon size={14} />
          </div>
          <span className="font-semibold text-sm truncate max-w-[120px]">{data.label}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${statusColors[data.status]}`} />
        </div>
      </div>

      {/* Body */}
      <div className="p-3 space-y-3">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Cpu size={12} />
            <span>CPU</span>
          </div>
          <span className={data.cpu > 80 ? 'text-red-400 font-mono' : 'text-foreground font-mono'}>
            {data.cpu}%
          </span>
        </div>
        
        {/* Simple Progress Bar for CPU */}
        <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-300 ${data.cpu > 80 ? 'bg-red-500' : 'bg-blue-500'}`} 
            style={{ width: `${data.cpu}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
           <div className="flex items-center gap-1">
            <Activity size={12} />
            <span>MEM</span>
          </div>
          <span className="text-foreground font-mono">{data.memory} GB</span>
        </div>
      </div>

      {/* Handles */}
      <Handle type="target" position={Position.Left} className="w-3 h-3 bg-muted-foreground border-2 border-background" />
      <Handle type="source" position={Position.Right} className="w-3 h-3 bg-muted-foreground border-2 border-background" />
    </div>
  );
};

export default memo(ServiceNode);
