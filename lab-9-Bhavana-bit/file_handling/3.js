const fs = require('fs');

try 
{
    fs.writeFileSync('file1.txt', 'This is a write operation');
    console.log('File written successfully');
}
catch (err) 
{
    console.error('Error writing to file:', err);
}
