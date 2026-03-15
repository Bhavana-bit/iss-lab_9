const fs = require('fs');

try 
{
    const data = fs.readFileSync('file1.txt', 'utf8');
    console.log(data); 
} 
catch (err) 
{
    console.error(err); 
}
