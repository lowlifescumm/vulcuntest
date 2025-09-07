const jwt = require("jsonwebtoken");
/**
 * Middleware for authenticating users.
 * Verifies the JWT token from the cookie.
 * @param {import('express').Request} req - The Express request object.
 * @param {import('express').Response} res - The Express response object.
 * @param {import('express').NextFunction} next - The next middleware function.
 * @returns {void}
 */
module.exports = function(req, res, next) {

  // Get the token from the cookies.
  const token = req.cookies.token
  // If there is no token, redirect to the login page.
  if (!token) return res.status(401).redirect('/login');

  try {
    // Verify the token.
    const decoded = jwt.verify(token, process.env.authToken);
    // Add the user to the request object.
    req.user = decoded.user;
    // Call the next middleware.
    next();
  } catch (e) {
    // If there is an error, log it, clear the cookie, and redirect to the home page.
    console.error(e);
    res.cookie('token',"",{
      expires: new Date(Date.now() - 900000)})
    res.status(500).redirect("/");
  }
};