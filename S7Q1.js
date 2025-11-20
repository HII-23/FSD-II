const fs = require('fs').promises; // Using fs.promises for promise-based file
operations
// Function to read a file asynchronously
const readFile = async (fileName) => {
    try {
        const data = await fs.readFile(fileName, 'utf8'); // Read the file as a string
        console.log(`Data from ${fileName}:`);
        console.log(data);
    } catch (err) {
        console.error(`Error reading file ${fileName}:`, err);
    }
};
// Function to read multiple files asynchronously using async/await
const readMultipleFiles = async () => {
    try {
        // Using Promise.all to read all files in parallel
        await Promise.all([
            readFile('file1.txt'),
            readFile('file2.txt'),
            readFile('file3.txt')
        ]);
        console.log('All files read successfully.');
    } catch (err) {
        console.error('Error reading files:', err);
    }
};
// Call the function to read the files
readMultipleFiles();