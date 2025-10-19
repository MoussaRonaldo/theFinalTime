const elementNames = ["Aluminum", "Antimony", "Argon" ,"Arsenic" ,"Barium" ,"Boron" ,"Bromine" ,"Calcium" ,"Carbon" ,"Chlorine" ,"Chromium" ,"Cobalt" ,"Copper" ,"Fluorine" ,"Gold" ,"Helium" ,"Hydrogen" ,"Iodine" ,"Iron" ,"Lead" ,"Lithium" ,"Magnesium" ,"Mercury" ,"Neon" ,"Nickel" ,"Nitrogen" ,"Oxygen" ,"Phosphorus" ,"Platinum" ,"Potassium" ,"Silicon" ,"Silver" ,"Sodium" ,"Strontium" ,"Sulfur" ,"Tin" ,"Titanium" ,"Tungsten" ,"Zinc" ,"Manganese"];

const elementSymbol =  ["Al" ,"Sb" ,"Ar" ,"As" ,"Ba" ,"B" ,"Br" ,"Ca" ,"C" ,"Cl" ,"Cr" ,"Co" ,"Cu" ,"F" ,"Au" ,"He" ,"H" ,"I" ,"Fe" ,"Pb" ,"Li" ,"Mg" ,"Hg" ,"Ne" ,"Ni" ,"N" ,"O" ,"P" ,"Pt" ,"K" ,"Si" ,"Ag" ,"Na" ,"Sr" ,"S" ,"Sn" ,"Ti" ,"W" ,"Zn" ,"Mn"];

const answerArray = [];

let score = 0;
let answer;
let currentMode;

const flashcard = document.getElementById("flashcard");
const answerCurrently = document.getElementById("answerTextBox");
document.getElementById("justTheAnswer").textContent = answer;
const counterDisplay = document.getElementById("counter")
const answerQ = document.getElementById("answerQ");
const answerCSS = document.getElementById("answerCSS");
const titleName = document.getElementById("titleName");

answerQ.addEventListener("click", enterIt);


function enterIt() {
    const userAnswer = answerCurrently.value.trim().toLowerCase();
    const realAnswer = answer.toLowerCase();

    if (userAnswer === realAnswer) {
        flashcard.style.backgroundColor = "green";
        score++;
        counterDisplay.textContent = score;
        answerCurrently.value = "";

        if (currentMode === "symbol") {
            symbolModeCommence();
        } else if (currentMode === "name") {
            nameModeCommence();
        } else if (currentMode === "combo") {
            comboModeCommence();
        }  else {
            flashcard.style.backgroundColor = "red";
            score = 0;
            counterDisplay.textContent = score;
        }
    }
}

const nameMode = document.getElementById("namesMode");
const symbolMode = document.getElementById("symbolsMode");
const comboMode = document.getElementById("combo");
symbolMode.addEventListener("click",symbolModeCommence);
nameMode.addEventListener("click",nameModeCommence);
comboMode.addEventListener("click",comboModeCommence);

function symbolModeCommence(){
    currentMode = "symbol";
    let randomNumber = Math.floor(Math.random()*elementNames.length);
    document.getElementById("prompter").textContent = elementSymbol[randomNumber];
    answer = elementNames[randomNumber];
    answerCurrently.value = "";
    console.log(answer);
    answerCSS.value = answer;

}


function nameModeCommence(){
    currentMode = "name";
    let randomNumber = Math.floor(Math.random()*elementNames.length);
    document.getElementById("prompter").textContent = elementNames[randomNumber];
    answer = elementSymbol[randomNumber];
    answerCurrently.value = "";
    titleName.textContent = "Question: What's the element symbol:";
    answerArray.push(answer);
    answerCSS.value = answer;

}

let comboNext = "symbol";

function comboModeCommence(){
    currentMode = "combo";
    let oneOrTwo = Math.floor(Math.random()*2)+1;
    let randomNumber = Math.floor(Math.random()*elementNames.length);
    if(comboNext === "symbol"){
        //symbol question
        document.getElementById("prompter").textContent = elementSymbol[randomNumber];
        answer = elementNames[randomNumber];
        comboNext = "name";
    } else {
        //name question
        document.getElementById("prompter").textContent = elementNames[randomNumber];
        answer = elementSymbol[randomNumber];
        comboNext = "symbol";
    }
    answerCurrently.value = "";
    console.log(answer);
    answerCSS.value = answer;

}

const checker = document.getElementById("checker");
checker.addEventListener("click", check);

function check(){
    console.log(answerArray);
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js');
}
