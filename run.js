const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set dummy environment variables to suppress Firebase warnings
process.env.FIREBASE_CONFIG = JSON.stringify({ projectId: 'delhimetroapi' });
process.env.GCLOUD_PROJECT = 'delhimetroapi';

// Import the logic from the functions folder
// Note: We are requiring them from the root, so the path is functions/functions/route
// However, the internal requires in those files are relative to their location.
// Node.js handles this correctly.

// But wait, the route.js and stations.js use firebase-functions.
// We need to make sure they work when called by Express.
const route = require('./functions/functions/route');
const stationsList = require('./functions/functions/stations');

app.get('/route-get', (req, res) => {
    route.get(req, res);
});

app.get('/stations-get', (req, res) => {
    stationsList.get(req, res);
});

app.get('/', (req, res) => {
    res.send(`
        <h1>Delhi Metro API Local Server</h1>
        <p>Endpoints:</p>
        <ul>
            <li><a href="/route-get?from=Dwarka&to=Palam">/route-get?from=Dwarka&to=Palam</a></li>
            <li><a href="/stations-get?value=blue">/stations-get?value=blue</a></li>
        </ul>
    `);
});

app.listen(PORT, () => {
    console.log(`Delhi Metro API is running at http://localhost:${PORT}`);
    console.log(`- To get a route: http://localhost:${PORT}/route-get?from=Dwarka&to=Palam`);
    console.log(`- To get stations: http://localhost:${PORT}/stations-get?value=blue`);
});
