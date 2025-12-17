import React, { useCallback, useEffect } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  useNodesState, 
  useEdgesState, 
  ConnectionMode,
  Node,
  BackgroundVariant
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../services/mockApi';
import { useStore } from '../../store/useStore';
import ServiceNode from './ServiceNode';
import { Loader2 } from 'lucide-react';

const nodeTypes = {
  serviceNode: ServiceNode,
};

export const GraphCanvas = () => {
  const { selectedAppId, selectedNodeId, setSelectedNodeId } = useStore();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // Fetch graph data when app changes
  const { data, isLoading, isError } = useQuery({
    queryKey: ['graph', selectedAppId],
    queryFn: () => selectedAppId ? api.fetchGraph(selectedAppId) : Promise.resolve(null),
    enabled: !!selectedAppId,
  });

  // Sync ReactFlow state with Query Data
  useEffect(() => {
    if (data) {
      setNodes(data.nodes);
      setEdges(data.edges);
    } else if (!selectedAppId) {
        setNodes([]);
        setEdges([]);
    }
  }, [data, setNodes, setEdges, selectedAppId]);

  const onNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
    setSelectedNodeId(node.id);
  }, [setSelectedNodeId]);

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, [setSelectedNodeId]);

  // Handle deletion via keyboard to ensure Inspector closes
  const onNodesDelete = useCallback((deleted: Node[]) => {
    if (deleted.some(node => node.id === selectedNodeId)) {
      setSelectedNodeId(null);
    }
  }, [selectedNodeId, setSelectedNodeId]);

  // Loading State
  if (isLoading) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-background text-muted-foreground gap-2">
        <Loader2 className="animate-spin" /> Loading graph...
      </div>
    );
  }

  // Empty State
  if (!selectedAppId) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-background/50 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="p-6 bg-card border border-border rounded-xl shadow-xl text-center max-w-sm">
            <h3 className="font-semibold text-lg text-foreground mb-2">No App Selected</h3>
            <p className="text-muted-foreground text-sm">Select an application from the right panel to view its service architecture.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-background relative group">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onNodesDelete={onNodesDelete}
        nodeTypes={nodeTypes}
        connectionMode={ConnectionMode.Loose}
        fitView
        deleteKeyCode={['Backspace', 'Delete']}
        minZoom={0.5}
        maxZoom={2}
      >
        <Background 
            variant={BackgroundVariant.Dots} 
            gap={20} 
            size={1} 
            color="#3f3f46" // Zinc-700
        />
        <Controls className="bg-card border-border fill-foreground text-foreground" />
      </ReactFlow>
      
      {/* Overlay Title */}
      <div className="absolute top-4 left-4 bg-card/80 backdrop-blur border border-border px-3 py-1.5 rounded-md text-sm font-medium z-10 pointer-events-none">
        {isLoading ? 'Syncing...' : 'Live Diagram'}
      </div>
    </div>
  );
};