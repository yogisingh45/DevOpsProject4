const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('DevOps CI/CD Project Working on 23rd Dec 2026');
});

app.listen(3000, () => {
    console.log('Running on port 3000');
