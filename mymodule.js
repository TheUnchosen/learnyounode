var fs = require('fs');
var path = require('path');

module.exports = function(direct, extend, callback) {
    fs.readdir(direct, function (err, files) {  
        if (err) {
          console.error('Error reading directory', err);
          return callback(err);
        };
    
        let filter = [];
        files.forEach(function(file) {
            if (path.extname(file) == "." + extend) {
                filter.push(file);
            };
        });
    
    return callback(null, filter);
    });
};