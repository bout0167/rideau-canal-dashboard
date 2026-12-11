# API Documentation

## Overview

The Rideau Canal Monitoring Dashboard provides a REST API built with Node.js and Express.

The API retrieves aggregated sensor data from Azure Cosmos DB and provides a health check endpoint.

**Base URL (local):**

`http://localhost:3000`

## Endpoints

### 1. Get Sensor Aggregations

**Endpoint:** `GET /api/aggregations`

**Description:** Retrieves all aggregated sensor documents stored in Azure Cosmos DB.

**Example request:**

```http
GET /api/aggregations
```

**Successful response:** `200 OK`

Returns a JSON array containing sensor aggregation documents.

Example:

```json
[
  {
    "id": "DowsLake-1796904000",
    "location": "DowsLake",
    "timestamp": "2026-12-10T12:00:00Z",
    "avgIceThickness": 32.5,
    "minIceThickness": 30.2,
    "maxIceThickness": 35.1,
    "avgSurfaceTemperature": -4.2,
    "minSurfaceTemperature": -5.0,
    "maxSurfaceTemperature": -3.1,
    "maxSnowAccumulation": 3.5,
    "avgExternalTemperature": -12.0,
    "readingCount": 30,
    "safetyStatus": "Safe"
  }
]
```

The example values are illustrative.

**Error response:** `500 Internal Server Error`

```json
{
  "error": "Could not retrieve data"
}
```

### 2. Health Check

**Endpoint:** `GET /api/health`

**Description:** Checks whether the dashboard API server is running.

**Example request:**

```http
GET /api/health
```

**Successful response:** `200 OK`

```json
{
  "status": "Dashboard API running"
}
```

## Data Source

Sensor aggregations are retrieved from:

- Database: `RideauCanalDB`
- Container: `SensorAggregations`
- Partition key: `/location`

## Error Handling

The API returns HTTP status `500` if an error occurs while retrieving data from Cosmos DB.

The health check endpoint confirms that the Express server is running but does not independently verify database connectivity.