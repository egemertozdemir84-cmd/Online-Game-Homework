let player = document.getElementById("player");
let obstacle = document.getElementById("obstacle");
let questionBox = document.getElementById("questionBox");
let questionText = document.getElementById("questionText");
let btnA = document.getElementById("btnA");
let btnB = document.getElementById("btnB");

let lanes = [45, 195, 345];
let currentLane = 1;
let obstacleLane = 1;

let obstacleY = 0;
let obstacleSpeed = 2;
let gameRunning = true;
let questionIndex = 0;
let questionTriggered = false;

let questions = [
    { q: "Care este funcția principală a procesorului?", a: "Prelucrează datele și execută instrucțiunile programelor.", b: "Asigură alimentarea electrică a calculatorului. ", correct: "A" },
    { q: "Ce componentă a procesorului se ocupă de calcule aritmetice și logice?", a: "Unitatea aritmetică și logică (ALU). ", b: "Unitatea de stocare externă. ", correct: "A" },
    { q: "Ce rol are unitatea de control (CU) din procesor?", a: "Stochează permanent datele utilizatorului.", b: "Coordonează executarea instrucțiunilor și fluxul de date.", correct: "B" },
    { q: "Ce tip de memorie este memoria cache a procesorului?", a: " Memorie rapidă, integrată în procesor, pentru acces frecvent. ", b: "Memorie externă pentru arhivarea fișierelor. a is correct", correct: "A" },
    { q: "Ce avantaj oferă un procesor cu mai multe nuclee?", a: "Crește capacitatea hard diskului.", b: "Permite executarea simultană a mai multor procese.", correct: "B" },
    { q: "Unde este montat procesorul într-un calculator?", a: "Pe placa de bază, într-un soclu special. ", b: "În interiorul sursei de alimentare. ", correct: "A" }
];

document.addEventListener("keydown", function(e) {
    if (!gameRunning) return;

    if (e.key === "ArrowLeft" && currentLane > 0) currentLane--;
    if (e.key === "ArrowRight" && currentLane < 2) currentLane++;

    player.style.left = lanes[currentLane] + "px";
});

function moveObstacle() {
    if (!gameRunning) return;

    obstacleY += obstacleSpeed;
    obstacle.style.top = obstacleY + "px";

    // Yarı yolda soru
    if (obstacleY > 250 && !questionTriggered) {
        showQuestion();
        questionTriggered = true;
    }

    // Çarpışma kontrolü
    if (obstacleY > 430) {
        if (currentLane === obstacleLane) {
            alert("Ai nimerit-o! Jocul începe din nou.");
            location.reload();
        } else {
            // Engel geçtiyse yeni engel
            resetObstacle();
        }
    }

    requestAnimationFrame(moveObstacle);
}

function resetObstacle() {
    obstacleY = 0;
    questionTriggered = false;
    obstacleLane = Math.floor(Math.random() * 3);
    obstacle.style.left = lanes[obstacleLane] + "px";
}

function showQuestion() {
    gameRunning = false;

    let currentQ = questions[questionIndex];

    questionText.innerText = currentQ.q;
    btnA.innerText = currentQ.a;
    btnB.innerText = currentQ.b;

    btnA.onclick = function() { checkAnswer("A"); };
    btnB.onclick = function() { checkAnswer("B"); };

    questionBox.classList.remove("hidden");
}

function checkAnswer(choice) {
    let correct = questions[questionIndex].correct;

    if (choice === correct) {
        questionBox.classList.add("hidden");
        questionIndex++;

        if (questionIndex >= questions.length) {
            alert("Felicitări! Ai terminat jocul 🎉.");
            location.reload();
        }

        gameRunning = true;
        moveObstacle(); // ENGEL KALDIĞI YERDEN DEVAM
    } else {
        alert("Răspuns greșit! Jocul începe din nou.");
        location.reload();
    }
}

function moveLeft() {
    if (!gameRunning) return;
    if (currentLane > 0) currentLane--;
    player.style.left = lanes[currentLane] + "px";
}

function moveRight() {
    if (!gameRunning) return;
    if (currentLane < 2) currentLane++;
    player.style.left = lanes[currentLane] + "px";
}


function restartGame() {
    location.reload();
}

resetObstacle();
moveObstacle();
