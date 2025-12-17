import { Node, Edge } from 'reactflow';

// --- Domain Entities ---

export interface AppEntity {
  id: string;
  name: string;
  description: string;
  updatedAt: string;
}

export type NodeStatus = 'Healthy' | 'Degraded' | 'Down';

// Data stored inside a ReactFlow Node
export interface ServiceNodeData {
  label: string;
  status: NodeStatus;
  memory: number; // in GB
  cpu: number; // 0-100 usage
  description?: string;
}

// ReactFlow specific types
export type ServiceNode = Node<ServiceNodeData>;

export interface GraphResponse {
  nodes: ServiceNode[];
  edges: Edge[];
}

export enum AppStatus {
  IDLE,
  LOADING,
  ERROR,
  SUCCESS
}
