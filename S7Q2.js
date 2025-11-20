const express = require('express');
const app = express();
const port = 3000;
// Middleware to parse JSON bodies
app.use(express.json());
// In-memory data store (this could be replaced by a database)
let users = [];
// Route to Create a new user
app.post('/users', (req, res) => {
    const { name, email } = req.body;
    // Basic validation
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }
    // Create a new user
    const newUser = { id: users.length + 1, name, email };
    users.push(newUser);
    // Respond with the created user
    res.status(201).json(newUser);
});
// Route to Read (get all users)
app.get('/users', (req, res) => {
    res.status(200).json(users);
});
// Route to Read (get a user by ID)
app.get('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json(user);
});
// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});