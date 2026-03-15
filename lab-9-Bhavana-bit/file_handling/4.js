const fs = require('fs');

try 
{
    fs.appendFileSync('file1.txt', '\nThis is an append operation\n');
    console.log('Data appended successfully');
} 
catch (err) 
{
    console.error('Error appending to file:', err);
}
