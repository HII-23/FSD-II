const express = require('express');
const bodyParser = require('body-parser');
const app = express();
// Middleware to parse incoming JSON data
app.use(bodyParser.json());
// In-memory database to store users (For demo purposes)
let users = [];
// POST route to create a new user
app.post('/users', (req, res) => {
    const { name, email, age } = req.body;
    // Check if all required fields are provided
    if (!name || !email || !age) {
        return res.status(400).json({ message: "Name, email, and age are required." });
    }
    // Create a new user object
    const newUser = {
        id: users.length + 1, // Auto-incremented ID
        name,
        email,
        age
    };
    // Add the new user to the users array
    users.push(newUser);
    // Send response back to the client
    res.status(201).json({
        message: "User created successfully",
        user: newUser
    });
});
// Route to get all users (optional, for testing purposes)
app.get('/users', (req, res) => {
    res.status(200).json(users);
});
// Set the server to listen on port 3000
app.listen(3000, () => {
    console.log('Server running on port 3000');
});