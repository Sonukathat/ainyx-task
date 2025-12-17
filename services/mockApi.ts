import { AppEntity, GraphResponse, ServiceNode, NodeStatus } from '../types';

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const MOCK_APPS: AppEntity[] = [
  { id: 'app-1', name: 'SuperTokens Go', description: 'Go backend services', updatedAt: '2m ago' },
  { id: 'app-2', name: 'SuperTokens Python', description: 'Python data pipeline', updatedAt: '1h ago' },
  { id: 'app-3', name: 'SuperTokens Node', description: 'NodeJS microservices', updatedAt: '5m ago' },
];

const generateGraphForApp = (appId: string): GraphResponse => {
  const isGo = appId === 'app-1';
  
  const nodes: ServiceNode[] = [
    {
      id: 'node-1',
      type: 'serviceNode',
      position: { x: 100, y: 100 },
      data: { 
        label: isGo ? 'Go API Gateway' : 'Py Ingest', 
        status: 'Healthy' as NodeStatus, 
        cpu: 45, 
        memory: 0.5,
        description: 'Main entry point for traffic.'
      },
    },
    {
      id: 'node-2',
      type: 'serviceNode',
      position: { x: 400, y: 50 },
      data: { 
        label: 'Auth Service', 
        status: 'Degraded' as NodeStatus, 
        cpu: 88, 
        memory: 1.2,
        description: 'Handles authentication tokens.'
      },
    },
    {
      id: 'node-3',
      type: 'serviceNode',
      position: { x: 400, y: 300 },
      data: { 
        label: 'Postgres Primary', 
        status: 'Healthy' as NodeStatus, 
        cpu: 12, 
        memory: 4.0,
        description: 'Primary database cluster.'
      },
    },
  ];

  const edges = [
    { id: 'e1-2', source: 'node-1', target: 'node-2', animated: true, style: { stroke: '#52525b' } },
    { id: 'e1-3', source: 'node-1', target: 'node-3', style: { stroke: '#52525b' } },
    { id: 'e2-3', source: 'node-2', target: 'node-3', animated: true, style: { stroke: '#52525b' } },
  ];

  return { nodes, edges };
};

export const api = {
  fetchApps: async (): Promise<AppEntity[]> => {
    await delay(600); // Simulate network
    // Random failure simulation (5% chance)
    if (Math.random() < 0.05) throw new Error("Random network error fetching apps");
    return MOCK_APPS;
  },

  fetchGraph: async (appId: string): Promise<GraphResponse> => {
    await delay(800);
    if (!appId) throw new Error("App ID required");
    return generateGraphForApp(appId);
  }
};
