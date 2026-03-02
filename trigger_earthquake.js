import { initializeApp } from "firebase/app";
import { getDatabase, ref, push, set } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyDaf5M7asQoW40--Y_ZgzYnTjTy_xejATc",
    databaseURL: "https://deepsightsih2025-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "deepsightsih2025",
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

async function sendEarthquakeAlert() {
    console.log("🚨 Sending Backup EARTHQUAKE Alert...");

    // Using Node C (Sender 4) as the trigger source
    const payload = {
        sender: "4",
        rssi: -65,
        timestamp: Date.now(),
        status: "CRITICAL",
        raw: "EARTHQ",
        type: "SOS"
    };

    try {
        const logRef = ref(db, 'receiver_logs');
        const newLogRef = push(logRef);
        await set(newLogRef, payload);

        await set(ref(db, 'latest_alert'), payload.raw);

        console.log("✅ EARTHQUAKE Alert successfully sent to Firebase!");
        process.exit(0);
    } catch (err) {
        console.error("❌ Error sending alert:", err);
        process.exit(1);
    }
}

sendEarthquakeAlert();
