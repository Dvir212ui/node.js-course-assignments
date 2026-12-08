/*
- דביר אוחנה ליאן דיאבאת
- File description: Express server with global logger middleware, authorization middleware for /admin, and routes for /, /admin, and /public
*/

const express = require('express');
const logger = require('./logger');
const authorize = require('./authorize');

const app = express();
const port = 3000;

// Global middleware for logging all requests
app.use(logger);

// Home route
app.get('/', (req, res) => {
  res.send('Welcome to the Home Page');
});

// Admin route (protected by authorize middleware)
app.get('/admin', authorize, (req, res) => {
  res.send('Welcome to the Admin Page');
});

// Public route
app.get('/public', (req, res) => {
  res.send('This is a public page');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});