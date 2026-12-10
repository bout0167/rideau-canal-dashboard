require("dotenv").config();

const express = require("express");
const { CosmosClient } = require("@azure/cosmos");

const app = express();

const client = new CosmosClient({
    endpoint: process.env.COSMOS_ENDPOINT,
    key: process.env.COSMOS_KEY
});

const container = client
    .database(process.env.COSMOS_DATABASE)
    .container(process.env.COSMOS_CONTAINER);

app.use(express.static("public"));

app.get("/api/aggregations", async (req, res) => {
    try {
        const query = "SELECT * FROM c";

        const { resources } = await container.items
            .query(query)
            .fetchAll();

        resources.sort((a, b) =>
            new Date(b.timestamp) - new Date(a.timestamp)
        );

        res.json(resources);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Could not retrieve data" });
    }
});

app.get("/api/health", (req, res) => {
    res.json({ status: "Dashboard API running" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Dashboard running at http://localhost:${PORT}`);
});