/**
 * Converts LoRa RSSI value to an approximate distance in meters.
 * Uses the Log-Distance Path Loss Model.
 * d = 10 ^ ((MeasuredPower - RSSI) / (10 * n))
 * 
 * @param {number} rssi - Received Signal Strength Indicator (dBm)
 * @param {number} measuredPower - RSSI at 1 meter (default -45 dBm)
 * @param {number} n - Path loss exponent (default 2.5 for urban/obstructed)
 * @returns {number} Distance in meters
 */
export const rssiToDistance = (rssi, measuredPower = -59, n = 2.0) => {
    if (!rssi || rssi === 0) return '---';
    const distance = Math.pow(10, (measuredPower - rssi) / (10 * n));
    return parseFloat(distance.toFixed(2));
};

export const getSignalColor = (rssi) => {
    if (!rssi || rssi === 0) return '#64748b'; // slate-500
    if (rssi > -65) return '#22c55e'; // green-500 (Elite)
    if (rssi > -85) return '#eab308'; // yellow-500 (Stable)
    return '#f43f5e'; // rose-500 (Bad)
};

/**
 * Normalizes RSSI for visualization (0 to 1 scale)
 */
export const normalizeRSSI = (rssi) => {
    const min = -120;
    const max = -30;
    if (rssi > max) return 1;
    if (rssi < min) return 0;
    return (rssi - min) / (max - min);
};
