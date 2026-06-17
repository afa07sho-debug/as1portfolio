let score = 0;
let timeLeft = 30;
let currentMole = -1;

let gameTimer;
let moleTimer;

function startGame() {

    clearInterval(gameTimer);
    clearInterval(moleTimer);

    score = 0;
    timeLeft = 30;

    document.getElementById("score").innerHTML = score;
    document.getElementById("time").innerHTML = timeLeft;
    document.getElementById("message").innerHTML = "";

    showMole();

    moleTimer = setInterval(showMole, 700);

    gameTimer = setInterval(() => {

        timeLeft--;

        document.getElementById("time").innerHTML = timeLeft;

        if(timeLeft <= 0){

            clearInterval(gameTimer);
            clearInterval(moleTimer);

            removeMole();

            document.getElementById("message").innerHTML =
                "🏆 Game Over! Final Score: " + score;
        }

    },1000);
}

function showMole(){

    removeMole();

    const moles = document.querySelectorAll(".mole");
    const holes = document.querySelectorAll(".hole");

    currentMole = Math.floor(Math.random() * 9);

    moles[currentMole].classList.add("show");
    holes[currentMole].classList.add("active");
}

function removeMole(){

    const moles = document.querySelectorAll(".mole");
    const holes = document.querySelectorAll(".hole");

    moles.forEach(mole => {
        mole.classList.remove("show");
    });

    holes.forEach(hole => {
        hole.classList.remove("active");
    });
}

function whack(index){

    if(index === currentMole){

        score++;

        document.getElementById("score").innerHTML = score;

        removeMole();

        currentMole = -1;
    }
}

function stopGame(){

    clearInterval(gameTimer);
    clearInterval(moleTimer);

    document.getElementById("message").innerHTML =
        "⏸ Game Paused";
}

function resetGame(){

    clearInterval(gameTimer);
    clearInterval(moleTimer);

    score = 0;
    timeLeft = 30;
    currentMole = -1;

    document.getElementById("score").innerHTML = "0";
    document.getElementById("time").innerHTML = "30";
    document.getElementById("message").innerHTML =
        "🔄 Game Reset";

    removeMole();
}