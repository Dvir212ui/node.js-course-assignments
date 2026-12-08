/*
- דביר אוחנה ליאן דיאבאת
- File description: Global middleware that logs the request method, URL, and current date and time
*/

// Logs request method, URL, and timestamp, then passes control
const logger = (req, res, next) => {
  console.log(`[${req.method}] ${req.url} - ${new Date().toISOString()}`);
  next(); // Passes control to the next middleware
};

module.exports = logger;