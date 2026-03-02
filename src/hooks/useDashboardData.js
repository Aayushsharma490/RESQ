import { useState, useEffect, useRef } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../firebase/config';

/**
 * useDashboardData Hook - STABLE V32 (PERSISTENCE & AUTH SYNC)
 * Features:
 * 1. Persistent 4-Node Whitelist: [MASTER, NODEC, NODE, MINEX].
 * 2. Pre-population: Nodes always exist in state (default OFFLINE).
 * 3. Status Priority: Direct sync with hardware 'status' and 'type' fields.
 * 4. Regex Precision: Word-boundary matching to avoid "NODE" vs "NODE A/C" collisions.
 */
export const useDashboardData = () => {
  const [stats, setStats] = useState({ safe: 0, help: 0, trouble: 0, offline: 0, total: 0 });
  const [nodes, setNodes] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  const enrichmentRef = useRef({});
  const discoveryRef = useRef({});
  const devicesCache = useRef([]);

  // FINAL STRICT WHITELIST & DISPLAY MAPPING
  const whitelist = ['MASTER', 'NODEC', 'NODE', 'MINEX'];
  const displayNameMap = {
    'MINEX': 'Node A',
    'NODEC': 'Node B',
    'NODE': 'Node C',
    'MASTER': 'Master Gateway'
  };

  useEffect(() => {
    // 1. Static Device Inventory & Real-time Sync
    const devicesRef = ref(db, 'devices');
    const unsubscribeDevices = onValue(devicesRef, (snapshot) => {
      const data = snapshot.val();
      const list = data ? Object.entries(data)
        .filter(([id]) => {
          const cleanId = id.toString().toUpperCase().replace(/[\s_]/g, '');
          return whitelist.includes(cleanId);
        })
        .map(([id, val]) => {
          const cleanId = id.toString().toUpperCase().replace(/[\s_]/g, '');
          const matched = whitelist.find(w => cleanId === w);
          return {
            id,
            name: matched || id,
            lat: val.lat || 28.6139,
            lng: val.lng || 77.2090,
            battery: val.battery || 100,
            status: val.status || 'OFFLINE',
            ...val
          };
        }) : [];
      devicesCache.current = list;
      syncAll();
      setLoading(false);
    });

    // 2. Multi-Path Telemetry Engine
    const logPaths = ['logs', 'receiver_logs', 'alerts', 'latest_alert'];
    const unsubscribes = logPaths.map(path => {
      return onValue(ref(db, path), (snapshot) => {
        const data = snapshot.val();
        if (!data) return;

        const extract = (obj) => {
          if (!obj || typeof obj !== 'object') return;

          // Key telemetry identifiers
          const rawS = (obj.sender || obj.Src || obj.id || obj.nodeId || obj.device_id || "").toString().trim().toUpperCase();
          const rssi = obj.master_rssi || obj.rssi || obj.RSSI || obj.rssi_val;
          const time = obj.timestamp || obj.time || Date.now();
          const rawMsg = String(obj.raw || obj.message || obj.msg || "").trim().toUpperCase();
          const objStatus = obj.status ? obj.status.toUpperCase() : null;

          if (rawS || rawMsg) {
            const cleanS = rawS.replace(/[\s_]/g, '');

            // Numeric Hardware ID Mapping
            const hardwareSenderMap = {
              '1': 'MASTER',
              '2': 'MINEX',
              '3': 'NODEC',
              '4': 'NODE'
            };
            const mappedS = hardwareSenderMap[cleanS] || cleanS;

            // EXACT WORD-BOUNDARY MATCHING
            let targetId = whitelist.find(w => mappedS === w);

            if (!targetId && rawMsg) {
              targetId = whitelist.find(w => {
                const regex = new RegExp(`\\b${w}\\b`, 'i');
                return regex.test(rawMsg);
              });
            }

            if (targetId) {
              const deviceMatch = devicesCache.current.find(d =>
                d.id.toString().toUpperCase().replace(/[\s_]/g, '') === targetId ||
                d.name.toString().toUpperCase().replace(/[\s_]/g, '') === targetId
              );
              const finalId = deviceMatch ? deviceMatch.id : targetId;

              // Ensure it's in discovery if not in cache (Pre-population backup)
              if (!devicesCache.current.some(d => d.id === finalId) && !discoveryRef.current[finalId]) {
                discoveryRef.current[finalId] = { id: finalId, name: finalId, status: 'ONLINE', battery: 100 };
              }

              // Message Cleaning & Emergency Interception
              let cleanMsg = obj.raw || obj.message || obj.msg || "";

              if (rawMsg.includes('EARTHQ')) cleanMsg = 'EARTHQUAKE DETECTED!';
              else if (rawMsg.includes('FLOOD')) cleanMsg = 'FLOOD WARNING!';
              else if (rawMsg.includes('FIRE')) cleanMsg = 'FIRE DETECTED!';
              else if (cleanMsg.includes(':')) {
                const parts = cleanMsg.split(':');
                cleanMsg = parts[parts.length - 1].replace(/!"$/, '').trim();
                if (whitelist.some(w => cleanMsg.toUpperCase().replace(/[\s_]/g, '') === w) && parts.length > 1) {
                  cleanMsg = parts[parts.length - 2].trim();
                }
              }

              // STATUS PRIORITY ENGINE
              let resStatus = objStatus || obj.type || 'ONLINE';

              // Handle emergencies
              if (rawMsg.includes('OFFLINE')) resStatus = 'OFFLINE';
              else if (rawMsg.includes('FALL') || rawMsg.includes('FELL') || rawMsg.includes('SOS') || rawMsg.includes('EARTHQ') || rawMsg.includes('FLOOD') || rawMsg.includes('FIRE')) resStatus = 'SOS';

              if (resStatus === 'TROUBLE') resStatus = 'SOS';

              const current = enrichmentRef.current[finalId] || { lastSeen: 0, status: 'ONLINE' };
              const rVal = rssi !== undefined ? Number(rssi) : undefined;

              if (time >= current.lastSeen) {
                // Heartbeat priority (Normal LOG packets without emergency keywords)
                if (rVal !== undefined && !objStatus && !obj.type && !rawMsg.match(/OFFLINE|FALL|FELL|SOS|EARTHQ|FLOOD|FIRE/)) {
                  resStatus = 'ONLINE';
                }

                enrichmentRef.current[finalId] = {
                  ...current,
                  rssi: rVal ?? current.rssi,
                  route: obj.route || obj.Route || current.route || 'DIRECT',
                  lastSeen: time,
                  status: resStatus,
                  message: (cleanMsg && !whitelist.some(w => cleanMsg.toUpperCase().replace(/[\s_]/g, '') === w)) ? cleanMsg : current.message || ""
                };
              }
            }
          }
          Object.values(obj).forEach(v => { if (v && typeof v === 'object') extract(v); });
        };
        extract(data);

        // Global Alert Processing
        if (path === 'alerts' || path === 'logs' || path === 'receiver_logs' || path === 'latest_alert') {
          setAlerts(prev => {
            let updated = [...prev];
            const flatten = (obj, pId) => {
              if (!obj || typeof obj !== 'object') return;
              if (obj.message || obj.msg || obj.raw || obj.status) {
                const rawMsg = String(obj.raw || obj.message || obj.msg || "").trim().toUpperCase();
                const sender = (obj.sender || obj.Src || obj.nodeId || "").toString().trim().toUpperCase().replace(/[\s_]/g, '');

                // Numeric Hardware ID Mapping
                const hardwareSenderMap = { '1': 'MASTER', '2': 'MINEX', '3': 'NODEC', '4': 'NODE' };
                const mappedSender = hardwareSenderMap[sender] || sender;

                let whiteMatch = whitelist.find(w => {
                  const regex = new RegExp(`\\b${w}\\b`, 'i');
                  return mappedSender === w || regex.test(rawMsg);
                });

                if (whiteMatch && !updated.some(a => a.id === pId)) {
                  let text = obj.raw || obj.message || obj.msg || obj.status;
                  let msgType = (obj.status || obj.type || 'LOG').toUpperCase();

                  if (rawMsg.includes('EARTHQ')) {
                    text = 'EARTHQUAKE DETECTED!';
                    msgType = 'CRITICAL';
                  } else if (rawMsg.includes('FLOOD')) {
                    text = 'FLOOD WARNING!';
                    msgType = 'CRITICAL';
                  } else if (rawMsg.includes('FIRE')) {
                    text = 'FIRE DETECTED!';
                    msgType = 'CRITICAL';
                  } else if (typeof text === 'string' && text.includes(':')) {
                    const parts = text.split(':');
                    text = parts[parts.length - 1].replace(/!"$/, '').trim();
                  }

                  updated.push({
                    id: pId,
                    type: msgType,
                    message: text,
                    sender: displayNameMap[whiteMatch] || whiteMatch,
                    time: obj.timestamp || obj.time || Date.now(),
                    severity: (msgType === 'SOS' || msgType === 'CRITICAL' || msgType === 'FALL' || rawMsg.includes('OFFLINE') || rawMsg.includes('FELL') || obj.status === 'TROUBLE') ? 'critical' : 'medium'
                  });
                }
              } else { Object.entries(obj).forEach(([k, v]) => flatten(v, k)); }
            };
            flatten(data, 'root');
            return updated.sort((a, b) => b.time - a.time).slice(0, 50);
          });
        }
        syncAll();
      });
    });

    function syncAll() {
      // THE FIX: Start with a "Seed List" of all 4 whitelist nodes
      // This ensures NODEC and others are ALWAYS visible even if no DB data exists yet.
      const seed = whitelist.map(name => ({
        id: name,
        name: name,
        status: 'OFFLINE',
        lastSeen: Date.now() - 3600000, // 1 hour ago default
        battery: 100
      }));

      // Merge with Firebase cache
      const combined = [...seed];
      devicesCache.current.forEach(device => {
        const cleanId = device.id.toUpperCase().replace(/[\s_]/g, '');
        const idx = combined.findIndex(s => s.id === cleanId);
        if (idx !== -1) combined[idx] = { ...combined[idx], ...device };
        else if (whitelist.includes(cleanId)) combined.push(device);
      });

      // Merge with discovered nodes
      Object.entries(discoveryRef.current).forEach(([id, n]) => {
        const cleanId = id.toUpperCase().replace(/[\s_]/g, '');
        const idx = combined.findIndex(s => s.id === cleanId);
        if (idx !== -1) combined[idx] = { ...combined[idx], ...n };
        else if (whitelist.includes(cleanId)) combined.push(n);
      });

      // Apply Enrichment
      const final = combined
        .filter(node => whitelist.includes(node.id.toUpperCase().replace(/[\s_]/g, '')))
        .map(node => {
          const tel = enrichmentRef.current[node.id] || enrichmentRef.current[node.name] || {};
          const cleanId = node.id.toUpperCase().replace(/[\s_]/g, '');
          const displayName = displayNameMap[cleanId] || node.name || node.id;

          return {
            ...node,
            name: displayName,
            rssi: tel.rssi ?? (node.rssi || null),
            route: tel.route || node.route || 'DIRECT',
            lastSeen: tel.lastSeen || node.lastSeen || Date.now(),
            status: tel.status || node.status || 'OFFLINE',
            message: tel.message || ""
          };
        });

      setNodes([...final]);
      setStats({
        safe: final.filter(n => n.status === 'ONLINE').length,
        trouble: final.filter(n => n.status === 'SOS' || n.status === 'FALL').length,
        offline: final.filter(n => n.status === 'OFFLINE').length,
        total: final.length
      });
    }

    return () => {
      unsubscribeDevices();
      unsubscribes.forEach(un => un());
    };
  }, []);

  return { stats, nodes, alerts, loading };
};
