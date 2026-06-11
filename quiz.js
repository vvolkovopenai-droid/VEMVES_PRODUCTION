const QUIZ_QUESTIONS = [
  {
    question: 'Как вы обычно решаете возникшую проблему в коде?',
    options: [
      { text: 'Ищу в документации или на StackOverflow годами проверенные методы.', score: 0 },
      { text: 'Пишу сам, полагаясь на базовое автодополнение IDE.', score: 1 },
      { text: 'Копирую кусок кода в ChatGPT и прошу исправить.', score: 2 },
      { text: 'Прошу встроенный в IDE чат исправить прямо в файле.', score: 3 },
      { text: 'Пишу промпт: "Исправь баг в этом модуле и прогони тесты".', score: 4 },
      { text: 'Просто описываю проблему в тикете, агент сам найдет и пофиксит.', score: 5 },
    ],
  },
  {
    question: 'Как выглядит ваш основной рабочий инструмент?',
    options: [
      { text: 'Классический редактор или IDE с минимумом плагинов.', score: 0 },
      { text: 'VS Code с установленным Copilot.', score: 1 },
      { text: 'Браузер с открытой вкладкой нейросети рядом с кодом.', score: 2 },
      { text: 'Cursor или другая AI-native IDE.', score: 3 },
      { text: 'Терминал с запущенным Claude Code или подобным инструментом.', score: 4 },
      { text: 'Система, где я только ревьювлю PR от агентов.', score: 5 },
    ],
  },
  {
    question: 'Что для вас значит "написать фичу"?',
    options: [
      { text: 'Продумать архитектуру и реализовать каждый символ вручную.', score: 0 },
      { text: 'Реализовать логику, используя подсказки для ускорения печати.', score: 1 },
      { text: 'Собрать из кусков, сгенерированных чатом.', score: 2 },
      { text: 'Набросать структуру и попросить AI заполнить детали.', score: 3 },
      { text: 'Описать спецификацию, пока агент вносит правки в файлы.', score: 4 },
      { text: 'Задать намерение и принять готовый результат.', score: 5 },
    ],
  },
];

let currentQuestionIndex = 0;
let userScores = [];

function initQuiz() {
  const openBtn = document.getElementById('open-quiz');
  const modal = document.getElementById('quiz-modal');
  const closeElements = document.querySelectorAll('[data-close]');

  if (!openBtn || !modal) return;

  openBtn.addEventListener('click', () => {
    currentQuestionIndex = 0;
    userScores = [];
    showModal();
    renderQuestion();
  });

  closeElements.forEach((el) => {
    el.addEventListener('click', hideModal);
  });
}

function showModal() {
  const modal = document.getElementById('quiz-modal');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function hideModal() {
  const modal = document.getElementById('quiz-modal');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function renderQuestion() {
  const container = document.getElementById('quiz-container');
  const data = QUIZ_QUESTIONS[currentQuestionIndex];

  container.innerHTML = `
    <div class="quiz-question">
      <h3 class="quiz-question-title">${data.question}</h3>
      <div class="quiz-options">
        ${data.options
          .map(
            (opt) => `
          <button class="quiz-option" data-score="${opt.score}">${opt.text}</button>
        `,
          )
          .join('')}
      </div>
    </div>
  `;

  const buttons = container.querySelectorAll('.quiz-option');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      userScores.push(parseInt(btn.dataset.score));
      nextStep();
    });
  });
}

function nextStep() {
  currentQuestionIndex++;
  if (currentQuestionIndex < QUIZ_QUESTIONS.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

function calculateResultIndex(scores) {
  if (scores.length === 0) return 0;
  const sum = scores.reduce((a, b) => a + b, 0);
  return Math.round(sum / scores.length);
}

function showResult() {
  const container = document.getElementById('quiz-container');
  const resultIndex = calculateResultIndex(userScores);
  /* global PARADIGMS, MILESTONES */
  const paradigmName = PARADIGMS[resultIndex];
  const milestone = MILESTONES.find((m) => m.tag === paradigmName);

  container.innerHTML = `
    <div class="quiz-result">
      <span class="quiz-result__tag">Ваш этап</span>
      <h3 class="quiz-result__title">${paradigmName}</h3>
      <p class="quiz-result__desc">${milestone ? milestone.description : ''}</p>
      <button class="quiz-result__button" id="go-to-stage">Посмотреть на ленте</button>
    </div>
  `;

  document.getElementById('go-to-stage').addEventListener('click', () => {
    hideModal();
    const card = document.querySelector('.card[data-tag="' + paradigmName + '"]');
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.style.outline = '2px solid var(--accent)';
      setTimeout(() => {
        card.style.outline = 'none';
      }, 2000);
    }
  });
}

// Инициализация при загрузке
if (typeof window !== 'undefined') {
  document.addEventListener('DOMContentLoaded', initQuiz);
}

// Экспорт для тестов
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calculateResultIndex, QUIZ_QUESTIONS };
}
