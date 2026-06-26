// server.js
// A Node.js simulator generating real-time autonomous robot fleet data in JSON format.

// Helper function to generate a random number within a specific range
function getRandomNumber(min, max, decimals = 0) {
    const value = Math.random() * (max - min) + min;
    return parseFloat(value.toFixed(decimals));
}

// Helper function to pick a random status for the robot
function getRandomStatus() {
    const statuses = ['Moving', 'Charging', 'Blocked', 'Idle', 'Maintenance Required'];
    const randomIndex = Math.floor(Math.random() * statuses.length);
    return statuses[randomIndex];
}

// Main function to generate the JSON telemetry data payload
function generateRobotTelemetry() {
    // Simulating a fleet of 3 different industrial robots
    const robotFleet = [
        {
            robotId: "ROBOT-ALPHA-01",
            model: "Avidbots-Scrubber-X",
            telemetry: {
                timestamp: new Date().toISOString(),
                batteryPercentage: getRandomNumber(15, 100),
                speedMetersPerSecond: getRandomNumber(0.0, 2.5, 2),
                headingDegrees: getRandomNumber(0, 359),
                location: {
                    latitude: getRandomNumber(43.940, 43.948, 5), // Simulating positions near North Oshawa
                    longitude: getRandomNumber(-78.890, -78.898, 5)
                },
                status: getRandomStatus(),
                hardwareAlerts: Math.random() > 0.85 ? "Low fluid levels detected" : "None"
            }
        },
        {
            robotId: "ROBOT-BRAVO-02",
            model: "OTTO-AMR-1500",
            telemetry: {
                timestamp: new Date().toISOString(),
                batteryPercentage: getRandomNumber(5, 100),
                speedMetersPerSecond: getRandomNumber(0.0, 1.8, 2),
                headingDegrees: getRandomNumber(0, 359),
                location: {
                    latitude: getRandomNumber(43.941, 43.949, 5),
                    longitude: getRandomNumber(-78.891, -78.899, 5)
                },
                status: getRandomStatus(),
                hardwareAlerts: Math.random() > 0.90 ? "Obstacle laser sensor obscured" : "None"
            }
        },
        {
            robotId: "ROBOT-CHARLIE-03",
            model: "Kinova-Mobile-Arm",
            telemetry: {
                timestamp: new Date().toISOString(),
                batteryPercentage: getRandomNumber(40, 100),
                speedMetersPerSecond: getRandomNumber(0.0, 0.5, 2),
                headingDegrees: getRandomNumber(0, 359),
                location: {
                    latitude: getRandomNumber(43.942, 43.945, 5),
                    longitude: getRandomNumber(-78.892, -78.895, 5)
                },
                status: getRandomStatus(),
                hardwareAlerts: "None"
            }
        }
    ];

    // Convert the JavaScript array/objects into a clean JSON string
    return JSON.stringify(robotFleet, null, 2);
}

// Simulate a live data stream by printing the JSON payload every 3 seconds
console.log("=== Starting Robot Telemetry Stream Server ===");
console.log("Press Ctrl + C to stop the simulation.\n");

setInterval(() => {
    const jsonPayload = generateRobotTelemetry();
    console.log("---------------- New Fleet Data Payload Received ----------------");
    console.log(jsonPayload);
    console.log("\n");
}, 3000);
