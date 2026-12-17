const express = require('express');
const { WebSocketServer } = require('ws');
const http = require('http');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

app.get('/', (req, res) => {
    res.send('Family Call Server is Running!');
});

app.get('/api/invite', (req, res) => {
    res.json({
        invite: {
            code: "ABC123",
            expiresAt: Date.now() + 86400000,
            token: "sample_token",
            url: "https://familycall.app/invite?code=ABC123"
        }
    });
});

app.post('/api/invite', (req, res) => {
    res.json({
        invite: {
            code: "ABC123",
            expiresAt: Date.now() + 86400000,
            token: "sample_token",
            url: "https://familycall.app/invite?code=ABC123"
        }
    });
});

app.get('/api/children', (req, res) => {
    res.json({ children: [] });
});

wss.on('connection', (ws) => {
    console.log('A device connected via WebSocket');

    ws.on('message', (message) => {
        console.log('Received:', message.toString());
        wss.clients.forEach(client => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(message.toString());
            }
        });
    });

    ws.on('close', () => {
        console.log('Device disconnected');
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
