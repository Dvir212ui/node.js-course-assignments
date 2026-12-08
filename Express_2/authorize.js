/*
- דביר אוחנה ליאן דיאבאת
- File description: Authorization middleware that checks if the query parameter user equals admin
*/

// Checks if user=admin is passed in query parameters
const authorize = (req, res, next) => {
  const user = req.query.user;

  if (user !== 'admin') {
    return res.status(403).send('Access Denied'); // Denies access if not admin
  }

  next(); // Passes control to the route handler
};

module.exports = authorize;