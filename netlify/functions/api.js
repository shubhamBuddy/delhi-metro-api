const serverless = require('serverless-http');
const express = require('express');
const path = require('path');

const app = express();

// Set dummy environment variables to suppress Firebase warnings
process.env.FIREBASE_CONFIG = JSON.stringify({ projectId: 'delhimetroapi' });
process.env.GCLOUD_PROJECT = 'delhimetroapi';

// Point to the existing logic files
const route = require('../../functions/functions/route');
const stationsList = require('../../functions/functions/stations');

// Define routes (similar to run.js)
app.get('/route-get', (req, res) => {
    route.get(req, res);
});

app.get('/stations-get', (req, res) => {
    stationsList.get(req, res);
});

app.get('/', (req, res) => {
    res.send(`
        <h1>Delhi Metro API on Netlify</h1>
        <p>This is a serverless version of the Metro API.</p>
        <ul>
            <li><a href="/route-get?from=Dwarka&to=Palam">/route-get?from=Dwarka&to=Palam</a></li>
            <li><a href="/stations-get?value=blue">/stations-get?value=blue</a></li>
        </ul>
    `);
});

// Export the handler for Netlify
module.exports.handler = serverless(app);
