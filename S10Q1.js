// Importing the http module
const http = require('http');
// Define the hostname and port for the server
const hostname = '127.0.0.1';
const port = 3000;
// Create an HTTP server
const server = http.createServer((req, res) => {
    // Set the response header with a status code and content type
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');
    // Handle different routes
    if (req.url === '/') {
        res.end('<h1>Welcome to the Home Page!</h1>');
    } else if (req.url === '/about') {
        res.end('<h1>About Us</h1><p>This is a simple Node.js server.</p>');
    } else if (req.url === '/contact') {
        res.end('<h1>Contact Us</h1><p>You can contact us at example@domain.com.</p > ');
} else {
        res.statusCode = 404;
        res.end('<h1>404 Not Found</h1><p>The page you requested does not exist.</p > '); 
}
});
// Start the server and listen for requests
server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});