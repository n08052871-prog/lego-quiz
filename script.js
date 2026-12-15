// === Данные викторины (для примера) ===
const questions = [
  {
    question: "Какой блок в WeDo 2.0 запускает программу?",
    answers: ["Блок «Старт»", "Блок «Мотор»", "Блок «Датчик расстояния»"],
    correct: 0
  },
  {
    question: "Что делает блок «Повторить»?",
    answers: ["Останавливает мотор", "Заставляет действие повторяться несколько раз", "Измеряет расстояние"],
    correct: 1
  },
  {
    question: "Какого цвета кабель у мотора WeDo 2.0?",
    answers: ["Красный", "Чёрный", "Серый"],
    correct: 2
  }
  // Сюда можно добавить все 30 вопросов
];

// === Переменные состояния ===
let currentUser = {};
let currentQuestionIndex = 0;
let score = 0;
let mistakes = [];
let isAnswerSelected = false;

// === Регистрация ===
function register() {
  const nameInput = document.getElementById('regName');
  const ageSelect = document.getElementById('regAge');
  const groupSelect = document.getElementById('regGroup');
  const errorDiv = document.getElementById('regError');

  const name = nameInput.value.trim();
  
  if (name.length < 2) {
    errorDiv.style.display = 'block';
    return;
  }

  errorDiv.style.display = 'none';
  currentUser = {
    name: name,
    age: ageSelect.value,
    group: groupSelect.options[groupSelect.selectedIndex].text
  };

  // Показываем экран викторины
  document.getElementById('regScreen').style.display = 'none';
  document.getElementById('quizScreen').style.display = 'block';
  
  // Заполняем данные пользователя
  document.getElementById('quizUser').textContent = `Привет, ${currentUser.name}! Ты в группе: ${currentUser.group}`;

  nextQuestion(); // Запускаем первый вопрос
}

// === Логика викторины ===
function nextQuestion() {
  isAnswerSelected = false;
  document.getElementById('feedback').style.display = 'none';
  document.getElementById('nextBtn').style.display = 'none';

  if (currentQuestionIndex >= questions.length) {
    showResult();
    return;
  }

  const q = questions[currentQuestionIndex];
  
  document.getElementById('qnum').textContent = `Вопрос ${currentQuestionIndex + 1} из ${questions.length}`;
  document.getElementById('question').textContent = q.question;

  const answersContainer = document.getElementById('answers');
  answersContainer.innerHTML = '';

  q.answers.forEach((ans, index) => {
    const btn = document.createElement('div');
    btn.className = 'answer';
    btn.textContent = ans;
    btn.onclick = () => selectAnswer(index, q.correct);
    answersContainer.appendChild(btn);
  });

  // Обновляем прогресс бар
  const percent = ((currentQuestionIndex) / questions.length) * 100;
  document.getElementById('bar').style.width = percent + '%';
}

function selectAnswer(selectedIndex, correctIndex) {
  if (isAnswerSelected) return; // Нельзя выбрать дважды
  isAnswerSelected = true;

  const allAnswers = document.querySelectorAll('.answer');
  allAnswers.forEach(btn => btn.disabled = true);

  const selectedBtn = allAnswers[selectedIndex];
  const correctBtn = allAnswers[correctIndex];

  // Подсветка правильного/неправильного
  if (selectedIndex === correctIndex) {
    selectedBtn.classList.add('correct');
    score++;
  } else {
    selectedBtn.classList.add('wrong');
    correctBtn.classList.add('correct');
    
    // Сохраняем ошибку для отчета
    mistakes.push({
      question: questions[currentQuestionIndex].question,
      correctAnswer: questions[currentQuestionIndex].answers[correctIndex],
      userAnswer: questions[currentQuestionIndex].answers[selectedIndex]
    });
  }

  // Обратная связь
  const feedback = document.getElementById('feedback');
  feedback.style.display = 'block';
  if (selectedIndex === correctIndex) {
    feedback.className = 'feedback good';
    feedback.textContent = 'Верно! Молодец! 🎉';
  } else {
    feedback.className = 'feedback bad';
    feedback.textContent = `Ой, тут ошибка. Правильный ответ: ${questions[currentQuestionIndex].answers[correctIndex]}`;
  }

  document.getElementById('nextBtn').style.display = 'inline-block';
}

// === Результат и отправка ===
function showResult() {
  document.getElementById('quizScreen').style.display = 'none';
  document.getElementById('resultScreen').style.display = 'flex'; // Или block, если в CSS не flex
  document.getElementById('bar').style.width = '100%'; // Финишная черта

  const total = questions.length;
  const percentage = Math.round((score / total) * 100);
  
  // Медалька по баллам
  const medalEl = document.getElementById('medal');
  let medalText = '🥉';
  let titleText = 'Хороший результат!';
  
  if (percentage >= 80) medalText = '🥇';
  else if (percentage >= 50) medalText = '🥈';
  
  if (percentage === 100) titleText = 'Абсолютный чемпион LEGO! 🏆';
  else if (percentage > 70) titleText = 'Отличный результат! Ты настоящий инженер!';

  medalEl.textContent = medalText;
  document.getElementById('resultTitle').textContent = titleText;
  document.getElementById('score').textContent = `${score} из ${total} (${percentage}%)`;
  
  const textMap = {
    100: "Ты ответил на все вопросы правильно! Педагог будет гордиться!",
    90: "Почти идеально! Отличная работа с блоками WeDo.",
    70: "Хорошо, но есть куда расти. Разбери ошибки ниже.",
    0: "Не расстраивайся! Это была сложная викторина. Давай пройдем еще раз!"
  };
  
  let resultText = textMap[100] || "Ты справился! Посмотри свои ошибки, чтобы стать лучше.";
  for (let key in textMap) {
    if (percentage >= key) { resultText = textMap[key]; break; }
  }
  document.getElementById('resultText').textContent = resultText;

  // Показать список ошибок, если есть
  const mistakesDiv = document.getElementById('mistakes');
  const mistakeList = document.getElementById('mistakeList');
  if (mistakes.length > 0) {
    mistakesDiv.style.display = 'block';
    mistakeList.innerHTML = mistakes.map(m => 
      `<div class="mistake-item">
        <strong>Вопрос:</strong> ${m.question}<br>
        <span style="color:var(--green)">Твой ответ:</span> ${m.userAnswer}<br>
        <span style="color:var(--red)">Правильный:</span> ${m.correctAnswer}
      </div>`
    ).join('');
  } else {
    mistakesDiv.style.display = 'none';
  }
}

// === ФУНКЦИЯ ОТПРАВКИ (ИСПРАВЛЕНА) ===
function submitResultToTeacher() {
  const sendStatus = document.getElementById('sendStatus');
  sendStatus.className = 'send-status'; // Сброс классов
  sendStatus.style.display = 'block';
  sendStatus.textContent = 'Отправляем результат...';

  // 1. Собираем данные в объект
  const reportData = {
    user: currentUser,
    score: score,
    total: questions.length,
    percentage: Math.round((score / questions.length) * 100),
    mistakes: mistakes,
    timestamp: new Date().toISOString()
  };

  console.log('Данные для отправки:', reportData);

  // 2. Имитация отправки (AJAX/Fetch)
  // ЗАМЕНИ URL ниже на адрес твоего сервера
  fetch('/api/send-quiz-result', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(reportData)
  })
  .then(response => {
    if (!response.ok) throw new Error('Ошибка сети');
    return response.json();
  })
  .then(data => {
    sendStatus.classList.add('ok');
    sendStatus.textContent = '✅ Результат успешно отправлен педагогу!';
    // Здесь можно добавить логику скрытия кнопки отправки
  })
  .catch(error => {
    console.error('Ошибка отправки:', error);
    sendStatus.classList.add('fail');
    sendStatus.textContent = '⚠️ Не удалось отправить. Попробуй скачать отчёт ниже.';
  });
}

// === Скачивание отчёта (Локальный файл) ===
function downloadReport() {
  const reportData = {
    user: currentUser,
    score: `${score} из ${questions.length}`,
    mistakes: mistakes
  };

  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(reportData, null, 2));
  const downloadAnchorNode = document.createElement('a');
  downloadAnchorNode.setAttribute("href", dataStr);
  downloadAnchorNode.setAttribute("download", "otchet_lego_quiz.json");
  document.body.appendChild(downloadAnchorNode);
  downloadAnchorNode.click();
  downloadAnchorNode.remove();
}
