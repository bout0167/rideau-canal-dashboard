# Rideau Canal Monitoring Dashboard

## Project Overview

This repository contains the web dashboard for the Rideau Canal Real-Time Monitoring System.

The application retrieves aggregated sensor data from Azure Cosmos DB through a Node.js and Express backend and displays environmental conditions for three locations:

- Dow's Lake
- Fifth Avenue
- National Arts Centre (NAC)

The dashboard provides an overview of ice thickness, surface temperature, snow accumulation, external temperature and safety classification.

## Technologies

- Node.js
- Express.js
- Azure Cosmos DB
- HTML5
- CSS3
- JavaScript
- Chart.js
- dotenv

## Features

- Displays the latest aggregated readings for each location.
- Shows average ice thickness and surface temperature.
- Displays snow accumulation and external temperature.
- Shows the number of sensor readings.
- Displays the ice safety classification.
- Visualizes ice thickness and surface temperature using charts.
- Refreshes dashboard data automatically every 30 seconds.

## Repository Structure

```text
rideau-canal-dashboard/
├── README.md
├── server.js
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
├── docs/
│   └── api-documentation.md
└── public/
    ├── index.html
    ├── style.css
    └── script.js
```

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/bout0167/rideau-canal-dashboard.git
cd rideau-canal-dashboard
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file:

```bash
cp .env.example .env
```

Configure the following variables:

| Variable | Description |
|---|---|
| `COSMOS_ENDPOINT` | Azure Cosmos DB account URI |
| `COSMOS_KEY` | Azure Cosmos DB primary key |
| `COSMOS_DATABASE` | Cosmos DB database name |
| `COSMOS_CONTAINER` | Cosmos DB container name |
| `PORT` | Local server port (3000) |

Never commit your actual `.env` file or expose your Cosmos DB credentials.

### 4. Start the application

```bash
npm start
```

Open the dashboard:

`http://localhost:3000`

## API

The backend provides endpoints for retrieving sensor aggregations and checking application health.

See [API Documentation](docs/api-documentation.md).

## Azure Deployment

The dashboard is deployed using Azure App Service.

The application connects to Azure Cosmos DB using environment variables configured in the App Service settings.

The deployed application retrieves aggregated sensor data from the cloud database and displays it through the web interface.

## Related Project

This dashboard is part of the Rideau Canal Real-Time Monitoring System.

See the main project repository for the complete architecture, sensor simulator, Azure configuration and project documentation.

## Disclaimer

This project is an educational prototype using simulated sensor readings. Its safety classifications are based on demonstration thresholds and must not be used to determine actual ice safety.
