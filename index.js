'use strict';

const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API is running' });
});

app.get('/health', (req, res) => {
  res.json({ message: 'healthy' });
});

app.get('/me', (req, res) => {
  res.json({
    name: 'Mairo Gospel',
    email: 'mairogospel634@gmail.com',
    github: 'https://github.com/Gospelmairo',
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});
