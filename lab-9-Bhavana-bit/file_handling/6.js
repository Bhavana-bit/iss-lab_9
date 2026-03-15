const fs = require('fs');

try 
{
    fs.unlinkSync('file1.txt');
    console.log('File deleted successfully');
} 
catch (err) 
{
    console.error('Error deleting file:', err);
}
