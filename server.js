// server.js - Full-Stack Edition
const http = require('http');

function getRandomNumber(min, max, decimals = 0) {
    const value = Math.random() * (max - min) + min;
    return parseFloat(value.toFixed(decimals));
}

function getRandomStatus() {
    const statuses = ['Moving', 'Charging', 'Blocked', 'Idle', 'Maintenance'];
    return statuses[Math.floor(Math.random() * statuses.length)];
}

function generateRobotTelemetry() {
    return [
        {
            robotId: "ROBOT-ALPHA-01",
            model: "Avidbots-Scrubber-X",
            battery: getRandomNumber(15, 100),
            speed: getRandomNumber(0.0, 2.5, 2),
            location: `${getRandomNumber(43.940, 43.948, 4)}°N, ${getRandomNumber(-78.890, -78.898, 4)}°W`,
            status: getRandomStatus()
        },
        {
            robotId: "ROBOT-BRAVO-02",
            model: "OTTO-AMR-1500",
            battery: getRandomNumber(5, 100),
            speed: getRandomNumber(0.0, 1.8, 2),
            location: `${getRandomNumber(43.941, 43.949, 4)}°N, ${getRandomNumber(-78.891, -78.899, 4)}°W`,
            status: getRandomStatus()
        },
        {
            robotId: "ROBOT-CHARLIE-03",
            model: "Kinova-Mobile-Arm",
            battery: getRandomNumber(40, 100),
            speed: getRandomNumber(0.0, 0.5, 2),
            location: `${getRandomNumber(43.942, 43.945, 4)}°N, ${getRandomNumber(-78.892, -78.895, 4)}°W`,
            status: getRandomStatus()
        }
    ];
}

// Create the server to stream JSON to the frontend dashboard
const server = http.createServer((req, res) => {
    // Enable CORS so our frontend file can access this server
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');
    
    if (req.url === '/api/telemetry' && req.method === 'GET') {
        res.writeHead(200);
        res.end(JSON.stringify(generateRobotTelemetry()));
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ error: "Not Found" }));
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`[SUCCESS] Backend server running at http://localhost:${PORT}`);
    console.log(`[API ENDPOINT] Live JSON stream: http://localhost:${PORT}/api/telemetry`);
});
