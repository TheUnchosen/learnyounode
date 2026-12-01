const fs = require('fs');
const loadedFile = fs.readFile(process.argv[2], 'utf8', (err,data) =>
{
    if (err){
        console.error('Error reading file:', err);
        return;
    }
    let newLines = data.split('\n').length - 1;
    console.log(newLines);
});

//a lot of this code was done by referencing the previous code, as well as referencing the link provided in the problem
//the site geeksforgeeks was also used, which is my personal favorite for looking up anything code related (that and w3schools)