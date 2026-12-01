const args = process.argv.slice(2); //remove first two arguments as they do not relate to user input

let answer = 0
let i = 0
while (i < args.length){
    //console.log(args[i])  //this was to make sure it was looping properly
    answer = answer + +args[i]
    i++
    
}
console.log(answer)



//used nodejs.org as reference. there is an example on the site that helped with this code
//also used stackoverflow