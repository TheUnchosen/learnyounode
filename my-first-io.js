const fs = require('fs');
const loadedFile = fs.readFileSync(process.argv[2], 'utf8');
let newLines = loadedFile.split('\n').length - 1;
console.log(newLines);

//work was figured out by looking on stackoverflow