const theModule = require('./mymodule.js');

theModule(process.argv[2], process.argv[3], (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }
  data.forEach((file) => {
    console.log(file)
  });
});
