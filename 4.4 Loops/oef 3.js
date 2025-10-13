const prompt = require("prompt-sync")();

let start = Number(prompt("Geef een start getal in: "));
let eind = Number(prompt("Geef een eind getal in: "));

for(let i = start; i <= eind; i++){
    if(i%2 == 0){
        console.log(i)
    }
}