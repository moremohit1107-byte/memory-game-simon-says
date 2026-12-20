
let gameSeq = [];
let userSeq = [];

let btns = ["green", "red", "yellow", "blue"];
let started = false;
let level = 0;

let h2 = document.querySelector("h2");

// Start game
document.addEventListener("keydown", function () {
    if (started == false) {
        console.log("Game started");
        started = true;
        levelUp();
    }
});

// Game flash
function gameFlash(btn) {
    btn.classList.add("flash");

    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

// User flash
function userFlash(btn) {
    btn.classList.add("userflash");

    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}

// Level up
function levelUp() {
    userSeq = [];

    level++;
    h2.innerText = `Level ${level}`;

    let randomIdx = Math.floor(Math.random() * btns.length);
    let randomColor = btns[randomIdx];

    let randomBtn = document.querySelector(`.${randomColor}`);

    console.log("Random Index:", randomIdx);
    console.log("Random Color:", randomColor);

    gameSeq.push(randomColor);

    console.log("Game Sequence:", gameSeq);

    gameFlash(randomBtn);
}

// Check answer
function checkAns(idx) {
    console.log("Current Level:", level);

    if (userSeq[idx] === gameSeq[idx]) {

        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }

    } else {
        h2.innerText = `Game Over! Your score was ${level - 1}. Press any key to start.`;

        document.querySelector("body").style.backgroundColor = "red";

        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);

        reset();
    }
}

// Button press
function btnPress() {
    if (!started) return;

    let btn = this;

    userFlash(btn);

    let userColor = btn.getAttribute("id");

    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

// Select all buttons
let allBtns = document.querySelectorAll(".btn");

for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

// Reset game
function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
