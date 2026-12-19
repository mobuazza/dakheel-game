console.log("hello world");
const categories = {
    "الحيوانات": ["أسد", "قرد", "حرباء", "خفاش", "ثعلب", "تمساح", "حوت"],
    "الأنمي": ["ناروتو", "هنتر", "دراغون بول", "هجوم العمالقة", "بليتش", "ون بيس", "بلاك كلوفر"],
    "كرة قدم": ["ميسي", "نيمار", "كريستيانو رونالدو", "ديبروين", "انيستا", "مودريتش", "مبابي"]
};

const categorySelect = document.getElementById("category");

for (const name in categories) {
    const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        categorySelect.appendChild(option);
}

const setupScreen = document.getElementById('setup-screen');
const cardScreen = document.getElementById('card-screen');
const endScreen = document.getElementById('end-screen');
const playersInput = document.getElementById('players-count');
const startBtn = document.getElementById('start-btn');
const turnText = document.getElementById('turn-text');
const showBtn = document.getElementById('show-btn');
const cardEl = document.getElementById('card');
const nextBtn = document.getElementById('next-btn');
const revealBtn = document.getElementById('reveal-btn');
const resultBtn = document.getElementById('result');
const againBtn = document.getElementById('again-btn');

let playersCount, secretWord, imposter, currentPlayer;

function showScreen(screen) {
    setupScreen.classList.add("hidden");
    cardScreen.classList.add("hidden");
    endScreen.classList.add("hidden");
    screen.classList.remove("hidden");
}

function randomItem(list) {
    return list[Math.floor(Math.random()*list.length)];
}

function startGame() {
    playersCount = Number(playersInput.value);
    if (playersCount < 3 || playersCount > 12) {
        alert("عدد اللاعبين من 3 إلى 12");
        return;
    }

    const inputs = document.querySelectorAll(".name-input");
    names = [];
    for (let i = 0; i<playersCount; i++) {
        const typed = inputs[i].value.trim();
        names.push(typed || "لاعب " + (i+1));
    }

    const words = categories[categorySelect.value];
    secretWord = randomItem(words);
    imposter = Math.floor(Math.random()*playersCount);
    currentPlayer = 0;
    showScreen(cardScreen);
    showTurn();
}

function showTurn() {
    turnText.textContent = names[currentPlayer] + " خذ التلفون: ";
    showBtn.classList.remove("hidden");
    cardEl.classList.add("hidden");
    nextBtn.classList.add("hidden");
}

function showCard() {
    if (currentPlayer === imposter) {
        cardEl.textContent = "أنت الدخيل🕵️‍♂️";
    } else {
        cardEl.textContent = secretWord;
    }
    cardEl.classList.remove("hidden");
    showBtn.classList.add("hidden");
    nextBtn.classList.remove("hidden");
}

function nextPlayer() {
    currentPlayer++;
    if (currentPlayer < playersCount) {
        showTurn();
    } else {
        resultBtn.textContent = "";
        showScreen(endScreen);
    }
}

function revealImposter() {
    resultBtn.textContent = "الدخيل هو اللاعب: " + names[imposter];
}

startBtn.addEventListener("click", startGame);
showBtn.addEventListener("click", showCard);
nextBtn.addEventListener("click", nextPlayer);
revealBtn.addEventListener("click", revealImposter);
againBtn.addEventListener("click", () => showScreen(setupScreen));

const nameBox = document.getElementById("name-box");
let names = [];

function renderNameInputs() {
    nameBox.innerHTML = "";
    const count = Math.min(Number(playersInput.value), 12);
    for (let i = 0; i<count; i++) {
        const input = document.createElement("input");
        input.type = "text";
        input.className = "name-input";
        input.placeholder = "اسم اللاعب " + (i+1);
        nameBox.appendChild(input);
    }
}

playersInput.addEventListener("input", renderNameInputs);
renderNameInputs();