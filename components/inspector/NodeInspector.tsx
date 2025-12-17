import React, { useEffect, useState } from 'react';
import { useStore } from '../../store/useStore';
import { useReactFlow } from 'reactflow';
import { ServiceNodeData, NodeStatus } from '../../types';
import { Badge, Input, Label, Slider, TabsList, TabsTrigger, Button } from '../ui/Primitives';
import { X, Save } from 'lucide-react';

export const NodeInspector = () => {
  const { selectedNodeId, activeInspectorTab, setActiveInspectorTab, setSelectedNodeId } = useStore();
  const { getNode, setNodes } = useReactFlow();
  
  // Local state for form inputs to avoid excessive re-renders on every keystroke
  const [formData, setFormData] = useState<ServiceNodeData | null>(null);

  // Sync local state when selection changes
  useEffect(() => {
    if (selectedNodeId) {
      const node = getNode(selectedNodeId);
      if (node) {
        setFormData(node.data as ServiceNodeData);
      }
    }
  }, [selectedNodeId, getNode]);

  if (!selectedNodeId || !formData) return null;

  const handleUpdate = (updates: Partial<ServiceNodeData>) => {
    const newData = { ...formData, ...updates };
    setFormData(newData);
    
    // Persist to ReactFlow immediate model
    setNodes((nds) => 
      nds.map((node) => {
        if (node.id === selectedNodeId) {
          return { ...node, data: newData };
        }
        return node;
      })
    );
  };

  const getStatusVariant = (status: NodeStatus) => {
    switch (status) {
      case 'Healthy': return 'success';
      case 'Degraded': return 'warning';
      case 'Down': return 'destructive';
      default: return 'default';
    }
  };

  return (
    <div className="flex flex-col h-full bg-card border-l border-border animate-in slide-in-from-right-10 duration-200">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex flex-col gap-1">
          <h2 className="font-semibold text-lg">Inspector</h2>
          <span className="text-xs text-muted-foreground font-mono">{selectedNodeId}</span>
        </div>
        <div className="flex gap-2">
            <Badge variant={getStatusVariant(formData.status)}>{formData.status}</Badge>
            <button onClick={() => setSelectedNodeId(null)} className="md:hidden p-1 text-muted-foreground">
                <X size={20} />
            </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="p-4 pb-0">
        <TabsList>
          <TabsTrigger 
            active={activeInspectorTab === 'config'} 
            onClick={() => setActiveInspectorTab('config')}
          >
            Config
          </TabsTrigger>
          <TabsTrigger 
            active={activeInspectorTab === 'runtime'} 
            onClick={() => setActiveInspectorTab('runtime')}
          >
            Runtime
          </TabsTrigger>
        </TabsList>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {activeInspectorTab === 'config' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Service Name</Label>
              <Input 
                value={formData.label} 
                onChange={(e) => handleUpdate({ label: e.target.value })} 
              />
            </div>
            
            <div className="space-y-2">
              <Label>Description</Label>
              <textarea 
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={formData.description || ''}
                onChange={(e) => handleUpdate({ description: e.target.value })}
                placeholder="Describe this service..."
              />
            </div>

            <div className="space-y-2">
              <Label>Status Override</Label>
              <select 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                value={formData.status}
                onChange={(e) => handleUpdate({ status: e.target.value as NodeStatus })}
              >
                <option value="Healthy">Healthy</option>
                <option value="Degraded">Degraded</option>
                <option value="Down">Down</option>
              </select>
            </div>
          </div>
        )}

        {activeInspectorTab === 'runtime' && (
          <div className="space-y-6">
             {/* CPU Synced Control */}
             <div className="space-y-3 p-4 border border-border rounded-lg bg-secondary/20">
              <div className="flex justify-between items-center">
                <Label>CPU Allocation (%)</Label>
                <Input 
                  type="number" 
                  min={0} 
                  max={100} 
                  className="w-20 h-8 text-right font-mono"
                  value={formData.cpu}
                  onChange={(e) => {
                    const val = Math.min(100, Math.max(0, Number(e.target.value)));
                    handleUpdate({ cpu: val });
                  }}
                />
              </div>
              <Slider 
                min={0} 
                max={100} 
                value={formData.cpu}
                onChange={(e) => handleUpdate({ cpu: Number(e.target.value) })}
              />
            </div>

            {/* Memory Control */}
            <div className="space-y-3 p-4 border border-border rounded-lg bg-secondary/20">
              <div className="flex justify-between items-center">
                <Label>Memory (GB)</Label>
                <Input 
                  type="number" 
                  step={0.1}
                  className="w-20 h-8 text-right font-mono"
                  value={formData.memory}
                  onChange={(e) => handleUpdate({ memory: Number(e.target.value) })}
                />
              </div>
            </div>
          </div>
        )}
      </div>
      
      <div className="p-4 border-t border-border">
        <Button className="w-full">
            <Save className="mr-2 h-4 w-4" /> Save Configuration
        </Button>
      </div>
    </div>
  );
};
