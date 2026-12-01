const http = require('http')
let body = ''

http.get(process.argv[2], function (response) {
  response.on('data', function (chunk) {
    body += chunk
  })
  response.on('end', function () {
    console.log(body.length)
    console.log(body)
  })
})

//for whatever reason, bl module would not work. I had to figure out an alternate solution based on the first suggestiong
//given in the problem description.
