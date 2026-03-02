import https from 'https';

const DB_URL = "https://deepsightsih2025-default-rtdb.asia-southeast1.firebasedatabase.app";

const fetchData = (path) => {
    return new Promise((resolve, reject) => {
        https.get(`${DB_URL}${path}`, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    resolve(data);
                } catch (e) {
                    reject(e);
                }
            });
        }).on('error', reject);
    });
};

const run = async () => {
    try {
        console.log("Reading specific injected node...");
        const data = await fetchData('/devices/MANUAL_OVERRIDE_NODE.json');
        console.log("Response:", data);
    } catch (error) {
        console.error("Error:", error.message);
    }
};

run();
