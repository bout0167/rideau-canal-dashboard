
let iceChart;
let temperatureChart;

async function loadDashboard() {
    try {
        const response = await fetch("/api/aggregations");
        if (!response.ok) throw new Error("Could not load data");

        const data = await response.json();

        // Keep the newest aggregation for each location
        const latest = {};

        data.forEach(item => {
            if (!latest[item.location] ||
                new Date(item.timestamp) > new Date(latest[item.location].timestamp)) {
                latest[item.location] = item;
            }
        });

        const sensors = Object.values(latest);

        document.getElementById("sensor-cards").innerHTML = sensors.map(sensor => `
            <article class="card">
                <h3>${sensor.location}</h3>
                <p class="metric">Ice thickness: <strong>${sensor.avgIceThickness ?? "N/A"} cm</strong></p>
                <p class="metric">Surface temperature: <strong>${sensor.avgSurfaceTemperature ?? "N/A"} °C</strong></p>
                <p class="metric">Snow accumulation: <strong>${sensor.maxSnowAccumulation ?? "N/A"} cm</strong></p>
                <p class="metric">External temperature: <strong>${sensor.avgExternalTemperature ?? "N/A"} °C</strong></p>
                <p class="metric">Readings: <strong>${sensor.readingCount ?? "N/A"}</strong></p>
                <p class="status ${sensor.safetyStatus}">
                    Status: ${sensor.safetyStatus ?? "Unknown"}
                </p>
            </article>
        `).join("");

        updateCharts(sensors);

        document.getElementById("last-updated").textContent =
            "Last updated: " + new Date().toLocaleTimeString();

    } catch (error) {
        console.error(error);
        document.getElementById("sensor-cards").textContent =
            "Unable to load sensor data.";
    }
}

function updateCharts(sensors) {
    const labels = sensors.map(sensor => sensor.location);

    if (iceChart) iceChart.destroy();
    if (temperatureChart) temperatureChart.destroy();

    iceChart = new Chart(document.getElementById("iceChart"), {
        type: "bar",
        data: {
            labels,
            datasets: [{
                label: "Average ice thickness (cm)",
                data: sensors.map(s => s.avgIceThickness)
            }]
        }
    });

    temperatureChart = new Chart(document.getElementById("temperatureChart"), {
        type: "bar",
        data: {
            labels,
            datasets: [{
                label: "Average surface temperature (°C)",
                data: sensors.map(s => s.avgSurfaceTemperature)
            }]
        }
    });
}

loadDashboard();
setInterval(loadDashboard, 30000);
