const prompt =  require ("prompt-sync")();

let Temp = Number(prompt("geef de temp:    "));

if (Temp > 20){
    console.log("het is warm");
}
else{
    console.log("het is koud");
}