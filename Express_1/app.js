/*
 * דביר אוחנה ליאן דיאבאת
 * File description: Express server with two global middlewares ("Hello1", "Hello2") and routing for /users and all other paths
 */

const express = require('express');
const app = express();
const port = 3000;

//First middleware
app.use((req, res, next) => {
  console.log('Hello1');
  res.write('<p>Hello1</p>');
  next();//Passes control to the next middleware
});

//Second middleware
app.use((req, res, next) => {
  console.log('Hello2');
  res.write('<p>Hello2</p>');
  next();//Passes control to the next middleware
});

// Specific route
app.use('/users', (req, res) => {
  res.write('<h1>Users Page</h1>');
  res.end();//Ends the response
});

// Default route
app.use('/', (req, res) => {
  res.write('<h1>Welcome to the Main Page</h1>');
  res.end();//Ends the response
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});