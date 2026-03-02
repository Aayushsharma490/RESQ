import React from 'react';
import { useDashboardData } from '../../hooks/useDashboardData';
import { Wifi, WifiOff, AlertTriangle, CheckCircle, Clock, Activity, ShieldAlert } from 'lucide-react';

/**
 * FirebaseDataPanel V22 - Classic Hardware Edition
 * Restored the simpler 'ONLINE/OFFLINE/TROUBLE' dashboard look.
 */
export const FirebaseDataPanel = () => {
    const { nodes, alerts, loading } = useDashboardData();

    if (loading) {
        return (
            <div className="flex items-center justify-center p-12 bg-panel-bg rounded-xl border border-slate-700">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
                    <p className="text-slate-400 font-mono text-sm animate-pulse tracking-widest uppercase">Initializing Sync...</p>
                </div>
            </div>
        );
    }

    // Sort: MASTER first, then alphabetical
    const sortedNodes = [...nodes].sort((a, b) => {
        if (a.id === 'MASTER') return -1;
        if (b.id === 'MASTER') return 1;
        return a.id.localeCompare(b.id);
    });

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full min-h-[500px]">
            {/* Left: Device Status */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col shadow-sm">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                        <Wifi className="w-5 h-5 text-blue-500" />
                        Live Device Status
                    </h3>
                    <div className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        <span className="text-[10px] text-green-600 dark:text-green-400 font-bold uppercase tracking-wider">Active</span>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-0 custom-scrollbar">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-900 sticky top-0 z-10">
                            <tr>
                                <th className="px-5 py-4">Device Name</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4 text-right">Last Seen</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {sortedNodes.map(node => (
                                <tr key={node.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="px-5 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-slate-900 dark:text-gray-200 uppercase tracking-tight">
                                                {node.name || node.id}
                                            </span>
                                            {node.message && <span className="text-[10px] text-slate-500 truncate max-w-[150px]">{node.message}</span>}
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-[11px] font-bold uppercase gap-1.5 ${node.status === 'ONLINE'
                                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                            : (node.status === 'SOS' || node.status === 'FALL')
                                                ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-500'
                                                : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-400'
                                            }`}>
                                            {node.status === 'ONLINE' ? <Wifi className="w-3 h-3" /> : (node.status === 'SOS' || node.status === 'FALL') ? <ShieldAlert className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                                            {(node.status === 'SOS' || node.status === 'FALL') ? 'TROUBLE' : node.status}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 text-right text-slate-500 font-mono text-xs">
                                        {node.lastSeen ? new Date(node.lastSeen).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : 'N/A'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Right: Live Sensor Logs */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col shadow-sm">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                        <Activity className="w-5 h-5 text-orange-500" />
                        Live Sensor Logs
                    </h3>
                </div>
                <div className="flex-1 overflow-y-auto p-0 custom-scrollbar">
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                        {alerts.map(log => (
                            <div key={log.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex items-start gap-3">
                                <div className={`mt-0.5 shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${log.severity === 'critical'
                                    ? 'bg-red-100 text-red-600 dark:bg-red-900/30'
                                    : 'bg-blue-100 text-blue-600 dark:bg-blue-900/30'
                                    }`}>
                                    {log.severity === 'critical' ? <AlertTriangle className="w-4 h-4" /> : <Activity className="w-4 h-4" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start mb-1">
                                        <p className="font-bold text-slate-900 dark:text-gray-200 text-sm truncate pr-2">
                                            {log.message}
                                        </p>
                                        <span className="text-[10px] text-slate-400 font-mono font-bold flex items-center gap-1 bg-slate-50 dark:bg-slate-900 px-1.5 py-0.5 rounded border border-slate-100 dark:border-slate-800">
                                            <Clock className="w-3 h-3" />
                                            {log.time ? new Date(log.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-wider">
                                        <span className="text-blue-500 font-mono">Src: {log.sender}</span>
                                        <span className={`px-1.5 rounded ${log.severity === 'critical' ? 'bg-red-100 text-red-600 dark:bg-red-900/30' : 'bg-slate-100 text-slate-600'}`}>
                                            {log.type}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {alerts.length === 0 && (
                            <div className="p-12 text-center text-slate-400 italic font-mono text-sm underline underline-offset-4 decoration-dotted">
                                Waiting for telemetry data...
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
