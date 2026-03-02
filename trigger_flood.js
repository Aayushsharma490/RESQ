import { initializeApp } from "firebase/app";
import { getDatabase, ref, push, set } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyDaf5M7asQoW40--Y_ZgzYnTjTy_xejATc",
    databaseURL: "https://deepsightsih2025-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "deepsightsih2025",
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

async function sendFloodAlert() {
    console.log("🌊 Sending Backup FLOOD Alert...");

    // Using Node B (Sender 3) as the trigger source
    const payload = {
        sender: "3",
        rssi: -72,
        timestamp: Date.now(),
        status: "CRITICAL",
        raw: "FLOOD",
        type: "SOS"
    };

    try {
        const logRef = ref(db, 'receiver_logs');
        const newLogRef = push(logRef);
        await set(newLogRef, payload);

        await set(ref(db, 'latest_alert'), payload.raw);

        console.log("✅ FLOOD Alert successfully sent to Firebase!");
        process.exit(0);
    } catch (err) {
        console.error("❌ Error sending alert:", err);
        process.exit(1);
    }
}

sendFloodAlert();
