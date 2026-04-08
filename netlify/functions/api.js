const serverless = require('serverless-http');
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

// Point to the existing logic files
const route = require('../../functions/functions/route');
const stationsList = require('../../functions/functions/stations');

// Define routes
app.get('/route-get', (req, res) => {
    route.getLogic(req, res);
});

app.get('/stations-get', (req, res) => {
    stationsList.getLogic(req, res);
});

// For compatibility with redirects
app.get('/api/route-get', (req, res) => {
    route.getLogic(req, res);
});

app.get('/api/stations-get', (req, res) => {
    stationsList.getLogic(req, res);
});

app.get('/', (req, res) => {
    res.send(`
        <h1>Delhi Metro API on Netlify</h1>
        <p>This is a serverless version of the Metro API.</p>
        <ul>
            <li><a href="/route-get?from=Palam&to=Model Town">/route-get?from=Palam&to=Model Town</a></li>
            <li><a href="/stations-get?value=blue">/stations-get?value=blue</a></li>
        </ul>
    `);
});

// Export the handler for Netlify
module.exports.handler = serverless(app);
