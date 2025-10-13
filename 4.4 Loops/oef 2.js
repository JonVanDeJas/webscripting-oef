const prompt = require("prompt-sync")();

let Getal = Number(prompt("Geef een getal in: "));

for(let i = Getal; i >= 0; i--){
    console.log(i)
}