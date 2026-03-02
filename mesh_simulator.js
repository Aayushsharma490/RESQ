import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, push } from "firebase/database";

/**
 * ATMANIRBHAR MESH SIMULATOR V29
 * Purpose: Simulates dynamic RSSI and Status for [MASTER, NODEC, NODE, MINEX].
 * Run with: node mesh_simulator.js
 */

const firebaseConfig = {
    apiKey: "AIzaSyDaf5M7asQoW40--Y_ZgzYnTjTy_xejATc",
    databaseURL: "https://deepsightsih2025-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "deepsightsih2025",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const targetNodes = ["MASTER", "NODEC", "NODE", "MINEX"];
const statuses = ["ONLINE", "ONLINE", "ONLINE", "SOS", "FALL"];

console.log("🚀 starting Neural Mesh Simulation...");
console.log("📡 Target Nodes:", targetNodes.join(", "));

async function simulate() {
    targetNodes.forEach(async (node) => {
        // 1. Generate Random Telemetry (with floating point for realism)
        const rssi = -60 - (Math.random() * 41); // -60 to -101 dBm
        const statusIdx = Math.floor(Math.random() * statuses.length);
        const status = statuses[statusIdx];
        const timestamp = Date.now();

        // 2. Prepare Payload
        const payload = {
            sender: node,
            rssi: rssi,
            timestamp: timestamp,
            status: status === "ONLINE" ? "ONLINE" : "TROUBLE",
            raw: `MSG:${Math.floor(Math.random() * 10000)}:${status}:${node}:${node}:Person Status Normal!`,
            type: status === "ONLINE" ? "LOG" : status
        };

        // Explicitly format for the user's specific parsing requirements in V29
        if (status !== "ONLINE") {
            payload.raw = `MSG:9652:${status}:${node}:${node}:Person ${status === 'FALL' ? 'Fell' : 'Alert'}!`;
        }

        try {
            // Push to receiver_logs (the primary feed for Mesh Network V29)
            const logRef = ref(db, 'receiver_logs');
            const newLogRef = push(logRef);
            await set(newLogRef, payload);

            // Also update latest_alert for fast reactivity
            if (status !== "ONLINE") {
                await set(ref(db, 'latest_alert'), payload.raw);
            }

            console.log(`✅ [${node}] Sent: RSSI ${rssi}dBm | Status: ${status}`);
        } catch (err) {
            console.error(`❌ Error updating ${node}:`, err.message);
        }
    });
}

// Run simulation every 5 seconds
console.log("⏱️  Updates will be sent every 5 seconds...");
setInterval(simulate, 5000);
simulate(); // Initial trigger
