const questions = [
    { text: "От боли помогает?", correct: "Эффективность" },
    { text: "До завтра пройдет?", correct: "Эффективность" },
    { text: "У ребенка аллергия", correct: "Безопасность" },
    { text: "Как на вкус?", correct: "Комфорт" },
    { text: "Сколько принимать?", correct: "Комфорт" },
    { text: "Есть побочка?", correct: "Безопасность" },
    { text: "Мне поможет?", correct: "Эффективность" },
    { text: "Как хранить?", correct: "Комфорт" },
    { text: "Я за рулем", correct: "Безопасность" },
    { text: "Здесь есть сахар?", correct: "Безопасность" },
    { text: "Не люблю сиропы", correct: "Комфорт" },
    { text: "К вечеру легче станет?", correct: "Эффективность" }
];

let currentQuestionIndex = 0;
let score = 0;

const phraseElement = document.getElementById('current-phrase');
const dropZones = document.querySelectorAll('.drop-zone');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const resultContainer = document.getElementById('result-container');

totalQuestionsSpan.textContent = questions.length;

// Drag events для фразы
phraseElement.addEventListener('dragstart', (e) => {
    phraseElement.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
});

phraseElement.addEventListener('dragend', (e) => {
    phraseElement.classList.remove('dragging');
});

// Drop zones events
dropZones.forEach(zone => {
    zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('drag-over');
    });

    zone.addEventListener('dragleave', (e) => {
        zone.classList.remove('drag-over');
    });

    zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('drag-over');

        const category = zone.parentElement.dataset.category;
        checkAnswer(category, zone);
    });
});

function checkAnswer(selectedCategory, zone) {
    const currentQuestion = questions[currentQuestionIndex];

    if (selectedCategory === currentQuestion.correct) {
        score++;
        zone.classList.add('correct');
        setTimeout(() => {
            zone.classList.remove('correct');
            nextQuestion();
        }, 800);
    } else {
        zone.classList.add('incorrect');
        setTimeout(() => {
            zone.classList.remove('incorrect');
            nextQuestion();
        }, 800);
    }
}

function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        phraseElement.textContent = questions[currentQuestionIndex].text;
        currentQuestionSpan.textContent = currentQuestionIndex + 1;
    } else {
        showResults();
    }
}

function showResults() {
    document.querySelector('.progress').style.display = 'none';
    document.querySelector('.phrase-container').style.display = 'none';
    document.querySelector('.categories').style.display = 'none';
    document.querySelector('.instruction').style.display = 'none';

    resultContainer.style.display = 'block';

    const percentage = Math.round((score / questions.length) * 100);

    document.getElementById('score').textContent = score;
    document.getElementById('max-score').textContent = questions.length;
    document.getElementById('percentage').textContent = percentage;
}
