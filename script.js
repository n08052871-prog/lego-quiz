/* ===== НАСТРОЙКА ОТПРАВКИ НА ПОЧТУ (Web3Forms) =====
   Ключ получен, отправка настроена. Если захотите сменить почту педагога —
   просто отредактируйте TEACHER_EMAIL ниже. */
const WEB3FORMS_KEY  = "74536c26-db5a-4c1f-85f7-64704110bc22";
const TEACHER_EMAIL  = "parygina.olga.anatolevna@mail.ru";

const student = { name: "", age: "", group: "" };

const questions = [
  // ===== Уровень 1: база =====
  { q: "Что такое смарт-хаб в наборе WeDo 2.0?",
    a: ["Коробка для хранения деталей LEGO","«Мозг» робота, который управляет моторами и датчиками","Специальная деталь для колёс","Инструкция по сборке"],
    correct: 1,
    hint: "Смарт-хаб — главный блок: к нему подключаются мотор и датчики, а команды приходят с планшета по Bluetooth." },
  { q: "Какие датчики есть в наборе WeDo 2.0?",
    a: ["Только датчик звука","Датчик наклона и датчик расстояния","Датчик температуры и датчик вкуса","Датчики в наборе не нужны"],
    correct: 1,
    hint: "Датчик наклона понимает, наклонили ли модель, а датчик расстояния «видит» предмет перед собой." },
  { q: "Что делает мотор в роботе?",
    a: ["Считает баллы","Заряжает планшет","Заставляет детали двигаться","Красит модель"],
    correct: 2,
    hint: "Мотор — это «мышцы» робота: он крутит колёса, вертолётные лопасти и другие механизмы." },
  { q: "Какая команда нужна, чтобы робот начал выполнение программы?",
    a: ["Стоп","Старт («начать отсюда»)","Мотор","Ждать 5 секунд"],
    correct: 1,
    hint: "Каждая программа в WeDo 2.0 начинается с зелёного блока старта — как сигнальный светофор." },
  { q: "Зачем в программе нужна команда «ждать»?",
    a: ["Чтобы робот сделал паузу в нужный момент","Чтобы робот отключился","Чтобы детали не сломались","Команды «ждать» не существует"],
    correct: 0,
    hint: "Без «ждать» команды выполнятся мгновенно. Пауза помогает роботу вовремя остановиться." },
  { q: "Как робот-модель общается с планшетом или компьютером?",
    a: ["Через Bluetooth — по беспроводной связи","По проводам через розетку","Робот кричит командам вслух","Никак, планшет не нужен"],
    correct: 0,
    hint: "Смарт-хаб подключается к устройству по Bluetooth — без единого провода." },
  { q: "Что делает датчик наклона?",
    a: ["Определяет цвет деталей","Понимает, наклонена ли модель и в какую сторону","Считает детали в наборе","Показывает погоду"],
    correct: 1,
    hint: "Датчик наклона распознаёт наклоны вперёд, назад, влево, вправо — и даже «тряску»." },
  { q: "Для чего роботу нужен датчик расстояния?",
    a: ["Измерять, насколько далеко предмет перед ним","Считать шаги робота","Взвешивать детали","Играть музыку"],
    correct: 0,
    hint: "Датчик расстояния — «глаза» робота: он помогает вовремя затормозить или схватить объект." },
  { q: "Что такое алгоритм?",
    a: ["Название набора LEGO","Порядок шагов, который приводит к результату","Вид мотора","Соревнование роботов"],
    correct: 1,
    hint: "Алгоритм — как рецепт: точная последовательность шагов. Программа — алгоритм, записанный для робота." },
  { q: "Что делает рычаг в механизме?",
    a: ["Помогает поднимать и давить с выигрышем в силе","Считает баллы","Включает мотор","Соединяет планшет с хабом"],
    correct: 0,
    hint: "Рычаг — простейший механизм: качели, тачка и подъёмник работают по одному принципу." },
  // ===== Уровень 2: датчики, условия, отладка =====
  { q: "Робот едет в стену и не останавливается. Что нужно сделать?",
    a: ["Поставить датчик расстояния и команду «если препятствие — стоп»","Крикнуть на робота","Снять мотор","Ничего, роботы не могут врезаться"],
    correct: 0,
    hint: "Датчик расстояния + условие «если» = робот сам увидит стену и вовремя затормозит." },
  { q: "Что такое цикл в программе?",
    a: ["Одна команда, которая выполняется один раз","Круглая деталь LEGO","Блок команд, который повторяется снова и снова","Игра робота с человеком"],
    correct: 2,
    hint: "Цикл экономит время: вместо десяти одинаковых команд ставим одну в цикле повтора." },
  { q: "Что произойдёт, если неправильно подключить мотор к смарт-хабу?",
    a: ["Робот взорвётся","Мотор не будет работать, программу нужно перепроверить","Ничего страшного не может случиться","Планшет сломается"],
    correct: 1,
    hint: "Ошибиться — не страшно! Инженеры всегда проверяют соединения и исправляют ошибки." },
  { q: "Каких шестерёнок в наборе LEGO не бывает?",
    a: ["Большая и маленькая","Прямозубая","Волшебная невидимая","Коронная (кольцевая)"],
    correct: 2,
    hint: "Шестерни бывают разные: большие, маленькие, коронные. А вот невидимых — только в фантастике!" },
  { q: "Твой робот собран, но не едет. С чего начать проверку?",
    a: ["Проверить: включён ли смарт-хаб, подключён ли мотор и правильная ли программа","Разобрать робота полностью","Позвонить в LEGO","Подождать, пока сам поедет"],
    correct: 0,
    hint: "Главное правило инженера: проверяем питание, соединения и программу по порядку — так ошибку найти проще всего." },
  { q: "Робот должен остановиться, когда ему на пути ставят ладонь. Что ему нужно?",
    a: ["Датчик расстояния и условие «если близко — стоп»","Больше моторов","Красная деталь LEGO","Команда «ждать»"],
    correct: 0,
    hint: "Датчик расстояния увидит ладонь, а условие «если» в нужный момент выполнит команду остановки." },
  { q: "Робот едет слишком быстро и сносит препятствия. Как его замедлить?",
    a: ["Уменьшить мощность мотора в программе","Разобрать робота","Выключить датчики","Добавить ещё мотор"],
    correct: 0,
    hint: "Мощность мотора задаётся числом: меньше число — медленнее едет. Как газ в машине." },
  { q: "Что произойдёт, если поставить в программу два блока «старт» рядом?",
    a: ["Запустятся две цепочки команд — робот будет делать несколько дел сразу","Программа сломается навсегда","Планшет выключится","Ничего, второй старт не нужен"],
    correct: 0,
    hint: "Каждый блок «старт» запускает свою цепочку команд — так робот умеет делать несколько дел параллельно." },
  { q: "Мигает ли смарт-хаб, когда разряжается батарейка?",
    a: ["Да, хаб предупреждает светом, что пора зарядить","Нет, он просто молчит","Он поёт песню","Хабов в наборе нет"],
    correct: 0,
    hint: "Световая индикация хаба — способ «общаться» с человеком: сигнал заряда, подключения и ошибок." },
  { q: "Какая команда повторяет блоки, пока не наступит нужное событие?",
    a: ["«Повторять до» — цикл с условием","«Стоп»","«Звук»","Такой команды нет"],
    correct: 0,
    hint: "Цикл с условием работает, пока выполняется правило: например, «мотай вперёд, пока до стены больше 5 см»." },
  { q: "Что такое последовательность в программе?",
    a: ["Команды выполняются одна за другой, по порядку","Команды выполняются наоборот","Команды выполняются вразброс","Программа без команд"],
    correct: 0,
    hint: "Робот выполняет команды строго сверху вниз — как и мы действуем по инструкции." },
  { q: "Как заставить робота мигать светом?",
    a: ["Смарт-хаб умеет светить и менять цвет — это задаётся блоком «свет» в программе","Нужен отдельный фонарик","Свет только у планшета","Роботы не умеют светить"],
    correct: 0,
    hint: "Блок «свет» в WeDo 2.0 включает и меняет цвет светодиода на хабе — например, мигание при тревоге." },
  { q: "Какой звук получится, если в блоке «звук» задать высокую частоту?",
    a: ["Высокий и тонкий, как свист","Низкий, как рычание","Никакого звука","Звук выбирает робот сам"],
    correct: 0,
    hint: "Число в блоке «звук» меняет высоту: больше число — выше тон, как у колокольчика." },
  // ===== Уровень 3: механика и инженерные задачи =====
  { q: "Что произойдёт, если маленькую шестерёнку соединить с большой?",
    a: ["Скорость изменится: одна будет крутиться быстрее другой","Шестерни расплавятся","Ничего не изменится","Робот полетит"],
    correct: 0,
    hint: "Соединяя шестерни разного размера, меняют скорость и силу — так работает коробка передач." },
  { q: "Почему модель с маленькими колёсами едет медленнее при том же моторе?",
    a: ["Маленькое колесо за один оборот проходит меньше пути","Маленькие колёса тяжелее","Так только в мультфильмах","Колёса ничего не значат"],
    correct: 0,
    hint: "Один оборот маленького колеса — короткий путь, большого — длинный. Размер колёс влияет на скорость." },
  { q: "Какая команда заставит мотор крутиться в обратную сторону?",
    a: ["Команда поворота влево","Отрицательная мощность или команда «назад»","Такое невозможно","Придётся пересобрать робота"],
    correct: 1,
    hint: "Меняем знак мощности (например, с 10 на −10) — и мотор крутится в другую сторону." },
  { q: "Что помогает роботу не упасть с края стола?",
    a: ["Датчик расстояния, направленный вниз","Второй мотор","Крупные колёса","Ничего не поможет"],
    correct: 0,
    hint: "Датчик расстояния, смотрящий вниз, заметит, что под колёсами больше нет стола, — и робот затормозит." },
  { q: "Робот должен ехать, только когда светло. Можно ли это сделать в WeDo 2.0?",
    a: ["Датчика света в наборе нет, но условие можно задать по кнопке или датчикам","Да, датчик расстояния видит свет","Робот чувствует свет кожей","Это невозможно в принципе"],
    correct: 0,
    hint: "В наборе WeDo 2.0 два датчика: наклона и расстояния. Часть задач придумываем через них." },
  { q: "Зачем инженер тестирует робота много раз?",
    a: ["Чтобы найти ошибки и сделать модель лучше","Чтобы напугать робота","Чтобы потратить время","Робот сам всё исправляет"],
    correct: 0,
    hint: "Тест — это проверка: «испытал → нашёл ошибку → исправил → испытал снова». Так работают все изобретатели." },
  { q: "Что важнее всего в успешном проекте робота?",
    a: ["Чёткая задача, продуманный план и проверка шагов","Самая дорогая деталь","Количество деталей","Удача"],
    correct: 0,
    hint: "Хороший инженер сначала думает: что нужно? Потом строит. Потом проверяет. Порядок — половина успеха!" }
];

let current = 0, score = 0, answered = false;
const mistakeLog = []; // номера вопросов, где ошиблись

const regScreen   = document.getElementById('regScreen');
const quizScreen  = document.getElementById('quizScreen');
const resultScreen= document.getElementById('resultScreen');
const qnumEl      = document.getElementById('qnum');
const questionEl  = document.getElementById('question');
const answersEl   = document.getElementById('answers');
const feedbackEl  = document.getElementById('feedback');
const nextBtn     = document.getElementById('nextBtn');
const bar         = document.getElementById('bar');

/* ===== Регистрация ===== */
function register() {
  const name = document.getElementById('regName').value.trim();
  if (name.length < 2) {
    document.getElementById('regError').style.display = 'block';
    return;
  }
  student.name  = name;
  student.age   = document.getElementById('regAge').value;
  student.group = document.getElementById('regGroup').value;

  regScreen.style.display = 'none';
  quizScreen.style.display = 'block';
  document.getElementById('quizUser').textContent =
    `Ученик: ${student.name}, ${student.age} лет · ${student.group}`;
  showQuestion();
}

/* ===== Викторина ===== */
function showQuestion() {
  answered = false;
  const item = questions[current];
  qnumEl.textContent = `Вопрос ${current + 1} из ${questions.length}`;
  questionEl.textContent = item.q;
  feedbackEl.className = 'feedback';
  feedbackEl.textContent = '';
  nextBtn.style.display = 'none';
  bar.style.width = (current / questions.length * 100) + '%';

  answersEl.innerHTML = '';
  item.a.forEach((text, i) => {
    const btn = document.createElement('button');
    btn.className = 'answer';
    btn.textContent = text;
    btn.onclick = () => checkAnswer(i, btn);
    answersEl.appendChild(btn);
  });
}

function checkAnswer(i, btn) {
  if (answered) return;
  answered = true;
  const item = questions[current];
  const buttons = answersEl.children;

  buttons[item.correct].classList.add('correct');
  if (i === item.correct) {
    score++;
    feedbackEl.textContent = '✅ Верно! ' + item.hint;
    feedbackEl.className = 'feedback good';
  } else {
    btn.classList.add('wrong');
    mistakeLog.push(current);
    feedbackEl.textContent = '❌ Не совсем. ' + item.hint;
    feedbackEl.className = 'feedback bad';
  }

  Array.from(buttons).forEach(b => b.disabled = true);
  nextBtn.style.display = 'inline-block';
  nextBtn.textContent = current === questions.length - 1 ? 'Узнать результат!' : 'Следующий вопрос →';
}

function nextQuestion() {
  current++;
  if (current < questions.length) showQuestion();
  else showResult();
}

/* ===== Результат ===== */
function showResult() {
  quizScreen.style.display = 'none';
  resultScreen.style.display = 'block';
  bar.style.width = '100%';

  const percent = Math.round(score / questions.length * 100);
  document.getElementById('score').textContent =
    `${student.name}, твой результат: ${score} из ${questions.length}`;

  let medal, title, text;
  if (percent >= 90) {
    medal = '🏆'; title = 'Настоящий робототехник!';
    text = 'Ты знаешь WeDo 2.0 как настоящий конструктор LEGO. Пора на продвинутый уровень!';
  } else if (percent >= 60) {
    medal = '🥈'; title = 'Хороший инженер!';
    text = 'Отличное начало! Ещё немного практики — и викторина тебе не помеха.';
  } else {
    medal = '🧱'; title = 'Начинающий сборщик!';
    text = 'Первый кирпичик знаний уже положен! Разберём сложные темы на занятии.';
  }
  document.getElementById('medal').textContent = medal;
  document.getElementById('resultTitle').textContent = title;
  document.getElementById('resultText').textContent = text;

  if (mistakeLog.length > 0) {
    document.getElementById('mistakes').style.display = 'block';
    const list = document.getElementById('mistakeList');
    mistakeLog.forEach(i => {
      const item = questions[i];
      const div = document.createElement('div');
      div.className = 'mistake-item';
      div.textContent = `${i + 1}. ${item.q} — правильный ответ: «${item.a[item.correct]}»`;
      list.appendChild(div);
    });
  }

  // Отправляем результат педагогу автоматически
  sendToTeacher();
}

/* ===== Отчёт ===== */
function buildReport() {
  const date = new Date().toLocaleString('ru-RU');
  let lines = mistakeLog.map(i => `${i + 1}. ${questions[i].q}`);
  if (!lines.length) lines = ['Все вопросы пройдены без ошибок! 🎉'];
  return `🎓 РЕЗУЛЬТАТ ВИКТОРИНЫ WeDo 2.0
──────────────────────
👤 Ученик: ${student.name}
🎂 Возраст: ${student.age} лет
📅 Группа: ${student.group}
⏰ Дата: ${date}
──────────────────────
✅ Верных ответов: ${score} из ${questions.length} (${Math.round(score/questions.length*100)}%)
${lines.join('\n')}`;
}

function downloadReport() {
  const blob = new Blob([buildReport()], { type: 'text/plain;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `отчёт_${student.name.replace(/\s+/g, '_')}.txt`;
  link.click();
  URL.revokeObjectURL(link.href);
}

/* ===== Отправка на почту педагогу через Web3Forms ===== */
async function sendToTeacher() {
  const status = document.getElementById('sendStatus');
  const btn = document.getElementById('sendBtn');

  if (WEB3FORMS_KEY === "ВСТАВЬТЕ_КЛЮЧ_СЮДА" || !WEB3FORMS_KEY) {
    status.className = 'send-status fail';
    status.textContent = '⚠️ Отправка не настроена: получите ключ на web3forms.com и вставьте его в начало файла script.js.';
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Отправляю...';
  status.className = 'send-status';
  status.textContent = 'Отправляю результат педагогу...';

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: `Результат викторины WeDo 2.0: ${student.name}`,
        from_name: 'Викторина WeDo 2.0',
        replyto: TEACHER_EMAIL,
        message: buildReport()
      })
    });
    const data = await response.json();
    if (data.success) {
      status.className = 'send-status ok';
      status.textContent = '✅ Результат отправлен педагогу на почту!';
      btn.textContent = 'Отправлено ✔';
    } else {
      throw new Error(data.message || 'Ошибка отправки');
    }
  } catch (e) {
    status.className = 'send-status fail';
    status.textContent = '⚠️ Не удалось отправить. Попробуй скачать отчёт ниже.';
    btn.disabled = false;
    btn.textContent = '📨 Отправить педагогу ещё раз';
  }
}
