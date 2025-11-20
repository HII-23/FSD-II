const express = require('express');
const { body, validationResult } = require('express-validator');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;
// Middleware to parse JSON and form data
app.use(bodyParser.json()); // For JSON payloads
app.use(bodyParser.urlencoded({ extended: true })); // For form data (x-www-formurlencoded)
// Route with input validation
app.post('/submit', [
    // Validate and sanitize input data using express-validator
    body('name').isString().withMessage('Name must be a string').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
    body('age').isInt({ min: 18 }).withMessage('Age must be a number and at least 18'),
    ], 
    (req, res) => {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    // If validation is successful, process the request data
    const { name, email, age } = req.body;
    res.status(200).json({
        message: 'Data received successfully',
        data: {
            name,
            email,
            age
        }
    });
});
// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});