const prompt =  require ("prompt-sync")();

let leeftijd = Number(prompt("wat is je leeftijd:   "));

if (Number.isNaN(leeftijd)){
    console.log("Je hebt een getal ingegeven");
}
