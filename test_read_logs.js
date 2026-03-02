import https from 'https';

const DB_URL = "https://deepsightsih2025-default-rtdb.asia-southeast1.firebasedatabase.app";

const fetchData = (path) => {
    return new Promise((resolve, reject) => {
        https.get(`${DB_URL}${path}`, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
};

const run = async () => {
    try {
        console.log("Reading receiver_logs...");
        const data = await fetchData('/receiver_logs.json');
        console.log("Response:", data);
    } catch (error) {
        console.error("Error:", error.message);
    }
};

run();
