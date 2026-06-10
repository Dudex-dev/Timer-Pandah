let timer;
let running=false;

let currentRound=1;
let isFight=true;

let timeLeft=300;
let totalTime=300;

const bell = new Audio(
"https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3"
);

function speak(text){

if('speechSynthesis' in window){

let msg=new SpeechSynthesisUtterance(text);

msg.lang='pt-BR';

speechSynthesis.speak(msg);

}

}

function updateDisplay(){

let min=Math.floor(timeLeft/60);
let sec=timeLeft%60;

document.getElementById('timer').innerHTML=
String(min).padStart(2,'0')+
":"+
String(sec).padStart(2,'0');

let percent=(timeLeft/totalTime)*100;

document.getElementById("progressBar").style.width=
percent+"%";

}

function startTimer(){

if(running) return;

running=true;

document.getElementById("status").innerHTML="LUTA";

bell.play();

speak("Round "+currentRound);

timer=setInterval(()=>{

timeLeft--;

if(timeLeft<=10 && timeLeft>0){

speak(timeLeft.toString());

}

if(timeLeft<=0){

bell.play();

if(isFight){

document.getElementById("status").innerHTML=
"DESCANSO";

document.getElementById("status").className=
"status rest";

speak("Descanso");

timeLeft=
parseInt(
document.getElementById("restTime").value
)*60;

totalTime=timeLeft;

isFight=false;

}else{

currentRound++;

let maxRounds=
parseInt(
document.getElementById("rounds").value
);

if(currentRound>maxRounds){

clearInterval(timer);

running=false;

document.getElementById("status").innerHTML=
"FINALIZADO";

document.getElementById("status").className=
"status finish";

bell.play();

setTimeout(()=>bell.play(),1000);

speak("Treino finalizado");

return;
}

document.getElementById("round").innerHTML=
currentRound;

document.getElementById("status").innerHTML=
"LUTA";

document.getElementById("status").className=
"status fight";

speak("Round "+currentRound);

timeLeft=
parseInt(
document.getElementById("fightTime").value
)*60;

totalTime=timeLeft;

isFight=true;

}

}

updateDisplay();

},1000);

}

function pauseTimer(){

clearInterval(timer);

running=false;

}

function resetTimer(){

clearInterval(timer);

running=false;

currentRound=1;

isFight=true;

document.getElementById("round").innerHTML="1";

document.getElementById("status").innerHTML="PRONTO";

document.getElementById("status").className=
"status fight";

timeLeft=
parseInt(
document.getElementById("fightTime").value
)*60;

totalTime=timeLeft;

updateDisplay();

}

function toggleFullscreen(){

if(!document.fullscreenElement){

document.documentElement.requestFullscreen();

}else{

document.exitFullscreen();

}

}

resetTimer();