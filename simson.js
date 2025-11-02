let gameSeq = [];
let userSeq = [];
let btns = ["red", "yellow", "purple", "green"];
let started = false; // abhi game start nhi huwa because false
let level = 0;
let high = [0];

//let highscore = localStorage.getItem("highscore") || 0; // by using the local storage the score store permenently

let h3 = document.querySelector("h3");
// h3.innerText = `Highest score is:${highscore}`;  // highscore that store permenent value   

let h2 = document.querySelector("h2");

// when any key press the game is start, so we apply the detection
document.addEventListener("keypress", function () {
    if (started == false) { // hamara game ek bar he start hoga
        console.log("Game Started!");
        started = true;
    } // step 1 complete
    levelup();
});

function levelup() {
    userSeq = []; // user ko start se sab click karne honge

    level++;
    h2.innerText = `Level ${level}`;

    //select the random btn;
    let randIdx = Math.floor(Math.random() * 3);
    let randcolor = btns[randIdx]; // choose the color from the btns array
    let randbtn = document.querySelector(`.${randcolor}`); // now we are choose the button
    // console.log(randIdx);
    // console.log(randcolor);
    // console.log(randbtn);
    //for the flash the btn
    gameSeq.push(randcolor);
    console.log(gameSeq);
    gameflash(randbtn);  // abhi game a work ke baad abhi user ka go to the btnpress();
}

// when computer click the button
function gameflash(btn) {
    btn.classList.add("gameflash");
    // timeout use for the flash the btn
    setTimeout(function () {
        btn.classList.remove("gameflash");
    }, 200);  // step 2 complete
}

// when user click the btn
function userflash(btn) {
    btn.classList.add("userflash");
    // timeout use for the flash the btn
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 200);  // step 2 complete
}


// for check 
function checkAns(idx) {
    // console.log("current level:",level);
    // let idx = level-1; // we can check the old arrays or click btns

    // userseq[0]===gameseq[0]; check all press  because idx is same;
    if (userSeq[idx] === gameSeq[idx]) {
        // console.log("same value"); 

        //user ne utni  value enter karde hai jitni game seq mai hai!!
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelup, 750);

        }
    }
    else {
         
        high.push(level);// push the level number in the high arr for the check the high score
        Highest(high);// check the high score value 

        // permenentlyhighscore(); 

        h2.innerHTML = `Game Over!  Your score was <b>${level}</b> <br>Press Any Key To Start.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";

        }, 200);
        reset();
    }
}


function btnPress() {
    // this = is the object name of the btn that we are pressing
    let btn = this;
    //  console.log("btn was pressed");
    //  console.log(this);  // when the btn is press then btn elment is print
    userflash(btn);

    // add into the userseq the user had press which key
    userColor = btn.getAttribute("id"); // we use id only for the check the brn color that we click
    console.log(userColor);
    userSeq.push(userColor);// now push in the userseq array

    //  console.log(userSeq);
    checkAns(userSeq.length - 1); // hum ko toh last color he check karna hai

}

// for the user clicks 
let allBtns = document.querySelectorAll(".btn"); 
for (btn of allBtns) {
    btn.addEventListener("click", btnPress) // calling the btnpress function
}


function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}

// this function can store the highest score permently
function permenentlyhighscore() {
    if (level - 1 > highscore) {
        highscore = level - 1;
        localStorage.setItem("highscore", highscore);
        h3.innerText = `🥇 High Score: ${highscore}`;
    }
}

function Highest(){
   let max=0;
   for(let i = 0;i<high.length;i++){
    if(max<high[i]){
        max=high[i];
        h3.innerText=`Higest score is:${max}`
    }
    else{

        h3.innerText=`Higest score is:${max}`
    }
   }
}  