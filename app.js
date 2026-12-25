let highScore=
Number(localStorage.getItem("highScore"))||0;
document.querySelector("#highScore").innerText="Highest Score:"+highScore;

let gameSeq=[];
let userSeq=[];
let btns=["yellow","red","purple","green"];
let started=false;
let level=0;
let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game is started");
        started=true;
        levelup();
    }
});
// function gameFlash(btn){
//     btn.classList.add("flash");
//     setTimeout(function(){
//         btn.classList.remove("flash");
//     },250);
// }
function gameFlash(btn) {
    playSound(btn.id);
    btn.classList.add("flash");

    setTimeout(() => {
        btn.classList.remove("flash");
    }, 250);
}
function userflash(btn) {
    playSound(btn.id);
    btn.classList.add("userflash");

    setTimeout(() => {
        btn.classList.remove("userflash");
    }, 250);
}
// function userflash(btn){
//     btn.classList.add("userflash");
//     setTimeout(function(){
//         btn.classList.remove("userflash");
//     },250);
// }
function levelup(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;

    let randIdx=Math.floor(Math.random()*3);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    //console.log(randBtn);
    gameSeq.push(randColor);
    // console.log(gameSeq);
    gameFlash(randBtn);
    


}
function checkAns(idx){
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelup,1000);
        }
    }else{
        playSound("wrong");
        h2.innerHTML=`Game Over!Your score was <b>${level}</b><br>Press any button to start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
        document.querySelector("body").style.backgroundColor="white";
        },150);
        if(level>highScore){
            highScore=level;
            localStorage.setItem("highScore",highScore);
        }
        document.querySelector("#highScore").innerText="Highest Score:"+highScore;
        reset();
    }
}

function btnPress(){
    console.log(this);
    let btn=this;
    userflash(btn);
    userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}
let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}
let audioCtx;

const soundFreq = {
    red: 329.63,
    yellow: 261.63,
    green: 392,
    purple: 440,
    wrong: 110
};

function playSound(color) {
    if (!audioCtx) {
        audioCtx = new AudioContext();
    }

    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const now = audioCtx.currentTime;
    const duration = color === "wrong" ? 0.4 : 0.2;

    osc.type = color === "wrong" ? "sawtooth" : "sine";
    osc.frequency.value = soundFreq[color];

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.15, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration);
    osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
    };
}
const startBtn = document.querySelector("#startBtn");

startBtn.addEventListener("click", function () {
    if (!started) {
        started = true;
        startBtn.style.display = "none";
        levelup();
    }
});