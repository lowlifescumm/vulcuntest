/**
 * @module routes/api
 * @description API routes
 */
var express = require('express')
/**
 * Express router for API routes.
 * @type {import('express').Router}
 */
var router = express.Router()
/**
 * Handles a POST request to search for tasks. This is a placeholder and does not currently search for tasks.
 * It logs the request body to the console, sends a 200 OK status, and redirects the user to the root path.
 * @param {import('express').Request} req - The Express request object.
 * @param {import('express').Response} res - The Express response object.
 * @returns {void}
 */
router.post('/search-tasks',function(req,res){
    // Log the request body to the console for debugging purposes.
    console.log(req.body)
    // Send a 200 OK status to indicate that the request was successful.
    res.sendStatus(200)
    // Redirect the user to the root path.
    res.redirect('/')
})

module.exports = router