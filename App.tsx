import React from 'react';
import { ReactFlowProvider } from 'reactflow';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Sidebar, TopBar } from './components/ui/LayoutComponents';
import { GraphCanvas } from './components/canvas/GraphCanvas';
import { AppList } from './components/panel/AppList';
import { NodeInspector } from './components/inspector/NodeInspector';
import { useStore } from './store/useStore';
import { X } from 'lucide-react';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

const RightPanelManager = () => {
  const { selectedNodeId, isMobilePanelOpen, setMobilePanelOpen } = useStore();

  // On desktop: Always visible, taking up space
  // On mobile: Fixed overlay drawer controlled by state
  const mobileClasses = `fixed inset-y-0 right-0 w-80 z-50 transform transition-transform duration-300 ease-in-out ${isMobilePanelOpen ? 'translate-x-0 shadow-2xl' : 'translate-x-full'}`;
  const desktopClasses = `hidden md:block w-80 lg:w-96 border-l border-border h-full bg-card`;

  const PanelContent = selectedNodeId ? <NodeInspector /> : <AppList />;

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobilePanelOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setMobilePanelOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <aside className={`${mobileClasses} bg-card border-l border-border md:hidden`}>
         <div className="h-full relative">
            <button 
                onClick={() => setMobilePanelOpen(false)}
                className="absolute top-3 right-3 p-1 text-muted-foreground hover:text-white z-50"
            >
                <X size={20} />
            </button>
            {PanelContent}
         </div>
      </aside>

      {/* Desktop Sidebar */}
      <aside className={desktopClasses}>
        {PanelContent}
      </aside>
    </>
  );
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactFlowProvider>
        <div className="flex flex-col h-screen overflow-hidden bg-background text-foreground font-sans">
          <TopBar />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar />
            <main className="flex-1 relative flex overflow-hidden">
              <div className="flex-1 h-full relative">
                <GraphCanvas />
              </div>
              <RightPanelManager />
            </main>
          </div>
        </div>
      </ReactFlowProvider>
    </QueryClientProvider>
  );
}

export default App;
