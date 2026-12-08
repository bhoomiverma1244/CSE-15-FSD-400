
const express = require('express');
const fs = require('fs');

const app = express();

// Home route
app.get('/', (req, res) => {
    fs.readFile('home.html', (err, data) => {
        if (err) {
            res.status(500).send("Error reading file");
        } else {
            res.send(data);
        }
    });
});

// About route
app.get('/about', (req, res) => {
    fs.readFile('about.html', (err, data) => {
        if (err) {
            res.status(500).send("Error reading file");
        } else {
            res.send(data);
        }
    });
});

// Contact route
app.get('/contact', (req, res) => {
    fs.readFile('contact.html', (err, data) => {
        if (err) {
            res.status(500).send("Error reading file");
        } else {
            res.send(data);
        }
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
