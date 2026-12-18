console.log("hello world");
const categories = {
    "الحيوانات": ["أسد", "قرد", "حرباء", "خفاش", "ثعلب", "تمساح", "حوت"],
    "الأنمي": ["ناروتو", "هنتر", "دراغون بول", "هجوم العمالقة", "بليتش", "ون بيس", "بلاك كلوفر"],
    "كرة قدم": ["ميسي", "نيمار", "كريستيانو رونالدو", "ديبروين", "انيستا", "مودرينش", "مبابي"]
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
    if (playersCount < 3) {
        alert("لازم 3 لاعبين على الأقل");
        return;
    }
    const words = categories[categorySelect.value];
    secretWord = randomItem(words);
    imposter = Math.floor(Math.random()*playersCount);
    currentPlayer = 0;
    showScreen(cardScreen);
    showTurn();
}

function showTurn() {
    turnText.textContent = "اللاعب رقم " + (currentPlayer+1) + " خذ التلفون: ";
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
    resultBtn.textContent = "الدخيل هو اللاعب رقم: " + (imposter + 1);
}

startBtn.addEventListener("click", startGame);
showBtn.addEventListener("click", showCard);
nextBtn.addEventListener("click", nextPlayer);
revealBtn.addEventListener("click", revealImposter);
againBtn.addEventListener("click", () => showScreen(setupScreen));