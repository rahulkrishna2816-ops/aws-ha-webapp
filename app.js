const express = require('express');
const os = require('os');
const app = express();
const PORT = 8080;

app.get('/', (req, res) => {
  res.send(`<h1>Highly Available App v1</h1><p>Served by host: ${os.hostname()}</p>`);
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', host: os.hostname() });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
