const fs = require('fs');
const path = require('path');
let direct = process.argv[2];
let extend = process.argv[3];

const printedList = fs.readdir(direct, (err, data) =>{
     if (err){
        console.error('Error reading directory', err);
        return;
    }
    data.forEach((fileInput) =>{
        if(path.extname(fileInput) == '.' + extend){
            console.log(fileInput);
        }
    })

})

//foreach method was found through official node documentation