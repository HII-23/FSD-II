const express = require('express');
const app = express();
const port = 3000;
// Middleware to parse incoming request bodies
app.use(express.json()); // For parsing application/json
app.use(express.urlencoded({ extended: true })); // For parsing application/x-wwwform-
urlencoded
// Sample middleware to validate input data
const validateInput = (req, res, next) => {
    const { name, age } = req.body;
    if (!name || !age) {
        return res.status(400).json({
            success: false,
            message: "Name and age are required!"
        });
    }
    if (isNaN(age) || age < 18) {
        return res.status(400).json({
            success: false,
            message: "Age must be a number and at least 18!"
        });
    }
    // If validation passes, move to the next middleware or route handler
    next();
};
// POST route to create a new user (with validation)
app.post('/create-user', validateInput, (req, res) => {
    const { name, age } = req.body;
    // Simulate saving the user data
    const user = {
        id: Math.floor(Math.random() * 1000),
        name,
        age
    };
    res.status(201).json({
        success: true,
        message: 'User created successfully',
        user
    });
});
// GET route to fetch user details (for demonstration)
app.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    // Simulate fetching a user (you could use a real database here)
    const user = {
        id: userId,
        name: "John Doe",
        age: 25
    };
    res.json({
        success: true,
        user
    });
});
// Default route for handling unknown requests
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});
// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});