const fs = require('fs').promises; // Using fs.promises API for file operations
// Function to read a file asynchronously using Promises
function readFile(fileName) {
    return fs.readFile(fileName, 'utf8')
        .then(data => {
            console.log(`Successfully read ${fileName}:`);
            return data; // Return file content
        })
        .catch(err => {
            console.error(`Error reading file ${fileName}:`, err);
            throw err; // Propagate error
        });
}
// Function to read multiple files asynchronously using async/await
async function readFiles() {
    try {
        // Wait for all file readings to complete
        const data1 = await readFile('file1.txt');
        const data2 = await readFile('file2.txt');
        const data3 = await readFile('file3.txt');
        // Log the file contents
        console.log(`File 1 content: ${data1}`);
        console.log(`File 2 content: ${data2}`);
        console.log(`File 3 content: ${data3}`);
    } catch (err) {
        console.error('Error during file read operations:', err);
    }
}
// Start reading the files
readFiles();