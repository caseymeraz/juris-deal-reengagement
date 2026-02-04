const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const path = require('path');
const twilio = require('twilio');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '.')));

const twilioClient = process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN
    ? twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
    : null;

app.post('/api/hubspot/*', async (req, res) => {
    try {
        const hubspotPath = req.params[0];
        const apiKey = req.headers['x-hubspot-api-key'];

        if (!apiKey) {
            return res.status(401).json({ error: 'API key required' });
        }

        const response = await fetch(`https://api.hubapi.com/${hubspotPath}`, {
            method: req.method,
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: req.body ? JSON.stringify(req.body) : undefined
        });

        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/hubspot/*', async (req, res) => {
    try {
        const hubspotPath = req.params[0];
        const apiKey = req.headers['x-hubspot-api-key'];

        if (!apiKey) {
            return res.status(401).json({ error: 'API key required' });
        }

        const response = await fetch(`https://api.hubapi.com/${hubspotPath}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            }
        });

        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/send-sms', async (req, res) => {
    try {
        const { to, message } = req.body;

        if (!twilioClient) {
            return res.status(400).json({ error: 'Twilio not configured' });
        }

        const result = await twilioClient.messages.create({
            body: message,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: to
        });

        res.json({ success: true, sid: result.sid });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
