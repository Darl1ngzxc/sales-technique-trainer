const questions = [
    {
        phrase: "Да, нет, мне наверное, не надо.",
        options: [
            "Да, может показаться, что это лишнее.",
            "Хорошо, Вы, конечно, сами смотрите, Вам решать.",
            "Понимаю Ваше сомнение."
        ],
        correctIndex: 2
    },
    {
        phrase: "Вопрос - уточнение",
        options: [
            "Расскажите, что Вы знаете о лечении суставов?",
            "Поделитесь, пожалуйста, что именно Вас смущает?",
            "А может попробуете?"
        ],
        correctIndex: 1
    },
    {
        phrase: "И так уже много взял, разве не хватит?",
        options: [
            "Совместное использование таблеток и мази обеспечит комплексное действие и значительно повысит эффективность терапии.",
            "Это еще мало, обычно врачи целый список назначают.",
            "Вот вы сейчас сэкономите, а потом еще больше потратите на лекарства и врачей, когда осложнения лечить будете."
        ],
        correctIndex: 0
    },
    {
        phrase: "Контрольный вопрос",
        options: [
            "Пробиваем? Берете?",
            "Вопросы остались?",
            "Стоит ли ещё о чем-то рассказать подробнее?"
        ],
        correctIndex: 2
    }
];

let currentQuestionIndex = 0;
let score = 0;
let draggedOptionIndex = null;

const phraseElement = document.getElementById('customer-phrase');
const answerZone = document.getElementById('answer-zone');
const optionsGrid = document.getElementById('options-grid');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const resultContainer = document.getElementById('result-container');

totalQuestionsSpan.textContent = questions.length;

function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];

    phraseElement.textContent = currentQuestion.phrase;
    answerZone.innerHTML = '<span class="placeholder">Перетащите сюда правильный ответ</span>';
    answerZone.classList.remove('has-answer', 'correct', 'incorrect');

    optionsGrid.innerHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.draggable = true;
        optionDiv.dataset.option = index;
        optionDiv.textContent = option;

        optionDiv.addEventListener('dragstart', handleDragStart);
        optionDiv.addEventListener('dragend', handleDragEnd);

        optionsGrid.appendChild(optionDiv);
    });
}

function handleDragStart(e) {
    draggedOptionIndex = parseInt(e.target.dataset.option);
    e.target.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
}

function handleDragEnd(e) {
    e.target.classList.remove('dragging');
}

answerZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    answerZone.classList.add('drag-over');
});

answerZone.addEventListener('dragleave', () => {
    answerZone.classList.remove('drag-over');
});

answerZone.addEventListener('drop', (e) => {
    e.preventDefault();
    answerZone.classList.remove('drag-over');

    if (draggedOptionIndex !== null) {
        checkAnswer(draggedOptionIndex);
    }
});

function checkAnswer(selectedIndex) {
    const currentQuestion = questions[currentQuestionIndex];
    const selectedOption = currentQuestion.options[selectedIndex];

    answerZone.innerHTML = `<div class="dropped-option">${selectedOption}</div>`;
    answerZone.classList.add('has-answer');

    const allOptions = document.querySelectorAll('.option');
    allOptions.forEach(opt => {
        opt.classList.add('used');
        opt.draggable = false;
    });

    if (selectedIndex === currentQuestion.correctIndex) {
        score++;
        answerZone.classList.add('correct');
    } else {
        answerZone.classList.add('incorrect');
    }

    setTimeout(() => {
        nextQuestion();
    }, 1500);
}

function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        currentQuestionSpan.textContent = currentQuestionIndex + 1;
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    document.querySelector('.progress').style.display = 'none';
    document.querySelector('.customer-phrase-container').style.display = 'none';
    document.querySelector('.answer-zone-container').style.display = 'none';
    document.querySelector('.answer-options').style.display = 'none';

    resultContainer.style.display = 'block';

    document.getElementById('score').textContent = score;
    document.getElementById('max-score').textContent = questions.length;
}

loadQuestion();
