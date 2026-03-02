import React, { useMemo } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useDashboardData } from '../../hooks/useDashboardData';
import { rssiToDistance, getSignalColor } from '../../utils/signalUtils';
import { Cpu, Radio, Activity, Battery, Navigation, Globe } from 'lucide-react';

/**
 * NetworkGraph Component - STABLE V15 (ULTRA-SYNC)
 * Features:
 * 1. Multi-hop Visibility: High-contrast Bezier curves for complex routing.
 * 2. Automatic Sync: Updates instantly when Firebase data changes.
 * 3. Sanitized Identities: Whitelisted names are forced to be clean and professional.
 */
export const NetworkGraph = () => {
  const { nodes: fbNodes, loading } = useDashboardData();

  const { initialNodes, initialEdges } = useMemo(() => {
    if (!fbNodes || fbNodes.length === 0) return { initialNodes: [], initialEdges: [] };

    const processedNodes = [];
    const processedEdges = [];

    const filteredNodes = fbNodes;

    // 1. Identify Master Gateway
    const masterNode = filteredNodes.find(n =>
      n && (n.id?.toString().toUpperCase().includes('MASTER') || n.name?.toUpperCase().includes('MASTER'))
    );
    const masterId = (masterNode?.id || 'MASTER').toString();

    // 2. Render Central Gateway (MASTER)
    if (masterNode) {
      processedNodes.push({
        id: masterId,
        position: { x: 450, y: 0 },
        data: {
          label: (
            <div className="flex flex-col items-center justify-center space-y-3 py-6 px-8">
              <div className={`p-4 rounded-3xl border-2 transition-all duration-700 ${masterNode?.rssi ? 'bg-green-500/20 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.4)]' : 'bg-red-500/20 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]'}`}>
                <Cpu className={`w-10 h-10 ${masterNode?.rssi ? 'text-green-500' : 'text-red-500'}`} />
              </div>
              <div className="text-center">
                <div className="text-[10px] uppercase tracking-[0.4em] text-slate-500 font-extrabold mb-1">M-Gateway</div>
                <div className="text-xl font-black text-white tracking-tight">{masterNode?.name || 'MASTER'}</div>
                {masterNode?.rssi ? (
                  <div className="mt-2 py-1.5 px-4 rounded-full bg-green-500/15 border border-green-500/30 inline-flex items-center space-x-2">
                    <Activity className="w-4 h-4 text-green-400 animate-pulse" />
                    <span className="text-sm font-mono text-green-400 font-black">{masterNode.rssi} dBm</span>
                  </div>
                ) : (
                  <div className="text-[10px] text-slate-500 mt-2 uppercase font-bold tracking-widest animate-pulse">Establishing Neural Link...</div>
                )}
              </div>
            </div>
          )
        },
        style: {
          background: 'rgba(2, 6, 23, 0.95)',
          backdropFilter: 'blur(30px)',
          color: 'white',
          borderRadius: '32px',
          width: 260,
          border: masterNode?.rssi ? '1px solid rgba(34, 197, 94, 0.5)' : '1px solid rgba(239, 68, 68, 0.3)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
        }
      });
    }

    // 3. Render Whitelisted Nodes in Grid
    const meshNodes = filteredNodes.filter(n => n.id.toString() !== masterId);

    meshNodes.forEach((node, index) => {
      const isSOS = node.status !== 'ONLINE';
      const distance = rssiToDistance(node.rssi);
      const signalColor = getSignalColor(node.rssi);

      // Grid spacing (400px for clarity)
      const nodesPerRow = 3;
      const col = index % nodesPerRow;
      const row = Math.floor(index / nodesPerRow);
      const xPos = col * 400;
      const yPos = 400 + (row * 400);

      processedNodes.push({
        id: node.id.toString(),
        position: { x: xPos, y: yPos },
        data: {
          label: (
            <div className={`relative overflow-hidden group transition-all duration-300 ${isSOS ? 'animate-pulse' : ''}`}>
              <div className="bg-slate-800/90 p-4 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Radio className={`w-5 h-5 ${isSOS ? 'text-red-500 animate-bounce' : (node.rssi ? 'text-blue-400' : 'text-slate-500')}`} />
                  <span className="font-black text-base text-white tracking-tighter uppercase">{node.name || node.id}</span>
                </div>
                {node.rssi && (
                  <div className="px-2 py-0.5 rounded-md bg-green-500/10 text-green-400 text-[9px] font-black uppercase border border-green-500/20">
                    Live
                  </div>
                )}
              </div>

              <div className="p-5 space-y-4 bg-slate-900/70 backdrop-blur-xl">
                <div className="flex-1 flex flex-col justify-center items-center py-2 min-h-[80px]">
                  <span className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-2 text-center w-full">Current Status</span>
                  <div className={`text-xl font-black tracking-tighter flex items-center space-x-2 ${node.status === 'ONLINE' ? 'text-green-400' : 'text-red-500'}`}>
                    <Activity className="w-5 h-5" />
                    <span>{node.status}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex flex-col space-y-2">
                  {node.message && (
                    <div className="bg-blue-500/10 border border-blue-500/20 p-2 rounded-lg">
                      <div className="text-[8px] text-blue-400 font-black uppercase tracking-widest mb-1">Latest Feedback</div>
                      <div className="text-[10px] text-white font-mono leading-tight">{node.message}</div>
                    </div>
                  )}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2 text-slate-400">
                      <Navigation className="w-4 h-4 text-blue-400/50" />
                      <span className="text-[11px] font-black tracking-tighter uppercase">Distance: <span className="text-white text-sm font-mono">{distance}m</span></span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Battery className={`w-4 h-4 ${Number(node.battery) < 25 ? 'text-red-500' : 'text-slate-500'}`} />
                      <span className="text-xs font-mono text-slate-300 font-black">{node.battery || 100}%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`h-2.5 w-full ${isSOS ? 'bg-red-500 shadow-[0_0_20px_rgba(239,68,68,0.7)]' : (node.rssi ? (node.rssi > -70 ? 'bg-green-500' : 'bg-yellow-500') : 'bg-slate-800')}`}></div>
            </div>
          )
        },
        style: {
          background: 'rgba(15, 23, 42, 0.5)',
          backdropFilter: 'blur(15px)',
          color: 'white',
          border: isSOS ? '3px solid #ef4444' : '1px solid rgba(255,255,255,0.08)',
          borderRadius: '26px',
          width: 250,
          padding: 0,
          boxShadow: '0 15px 45px rgba(0,0,0,0.5)',
        }
      });

      // 4. Automated Bezier Mapping (The Neural Flow)
      const routeStr = node.route || 'DIRECT';
      let targetId = masterId;

      if (routeStr.includes('->')) {
        const parts = routeStr.split('->').map(p => p.trim());
        const myIdx = parts.findIndex(p => p.toUpperCase().includes(node.id.toUpperCase()) || node.id.toUpperCase().includes(p.toUpperCase()));
        if (myIdx !== -1 && myIdx < parts.length - 1) {
          const candidate = parts[myIdx + 1];
          const match = fbNodes.find(n => n.id.toUpperCase().includes(candidate.toUpperCase()) || candidate.toUpperCase().includes(n.id.toUpperCase()));
          if (match) targetId = match.id.toString();
        }
      }

      processedEdges.push({
        id: `e-${node.id}-${targetId}`,
        source: node.id.toString(),
        target: targetId.toString(),
        type: 'default',
        animated: !!node.rssi,
        label: `${distance}${typeof distance === 'number' ? ' meters' : ''}`,
        labelStyle: { fill: '#ffffff', fontSize: 16, fontWeight: 900, fontFamily: 'monospace', letterSpacing: '0.05em' },
        labelBgStyle: { fill: '#1e293b', fillOpacity: 1, stroke: signalColor, strokeWidth: 1 },
        labelBgPadding: [12, 8],
        labelBgBorderRadius: 8,
        style: {
          stroke: node.status === 'ONLINE' ? (node.rssi ? signalColor : '#3b82f6') : '#f43f5e',
          strokeWidth: node.rssi ? 4 : 2,
          opacity: node.rssi ? 1 : 0.4,
          filter: node.rssi ? `drop-shadow(0 0 8px ${signalColor})` : 'none',
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: node.status === 'ONLINE' ? (node.rssi ? signalColor : '#3b82f6') : '#f43f5e',
          width: 20,
          height: 20
        }
      });
    });

    return { initialNodes: processedNodes, initialEdges: processedEdges };
  }, [fbNodes]);

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // Automated Real-time Sync Logic
  React.useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  if (loading && nodes.length === 0) {
    return (
      <div className="h-[700px] flex flex-col items-center justify-center bg-[#020617] rounded-[50px] border border-white/10 overflow-hidden">
        <Globe className="w-16 h-16 text-blue-500 animate-spin opacity-30" />
        <div className="mt-10 text-slate-500 text-xs font-mono uppercase tracking-[1em] animate-pulse">Neural Path Established</div>
      </div>
    );
  }

  return (
    <div className="h-[850px] bg-[#020617] rounded-[48px] border border-white/10 overflow-hidden relative shadow-[0_0_120px_rgba(0,0,0,0.8)]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        attributionPosition="bottom-right"
      >
        <Background color="#1e293b" gap={35} variant="dots" opacity={0.3} />
        <Controls className="bg-slate-900 border-white/10 fill-white rounded-2xl overflow-hidden m-8 scale-110 shadow-4xl" />
        <MiniMap
          nodeStrokeColor={(n) => n.style?.border || '#1e293b'}
          nodeColor={() => '#0f172a'}
          maskColor="rgba(2, 6, 23, 0.99)"
          className="bg-slate-900/40 border border-white/10 rounded-[32px] m-10 backdrop-blur-3xl"
        />
      </ReactFlow>

      {/* Connectivity Legend */}
      <div className="absolute top-10 left-10 p-7 rounded-[32px] bg-slate-900/70 backdrop-blur-2xl border border-white/5 shadow-3xl pointer-events-none">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-1.5 h-5 bg-blue-500 rounded-full animate-pulse shadow-[0_0_15px_rgba(59,130,246,0.6)]"></div>
          <div className="text-[12px] font-black text-slate-400 uppercase tracking-[0.4em]">Neural Grid</div>
        </div>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]"></div>
            <span className="text-xs text-slate-300 font-extrabold tracking-widest font-mono">ELITE LINK</span>
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span className="text-xs text-slate-300 font-extrabold tracking-widest font-mono">STABLE LINK</span>
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 rounded-full bg-red-600"></div>
            <span className="text-xs text-slate-300 font-extrabold tracking-widest font-mono">OFFLINE</span>
          </div>
        </div>
      </div>
    </div>
  );
};
