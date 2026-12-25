(function () {
  'use strict';

  const LETTERS = ['A', 'B', 'C', 'D'];
  const QUESTION_TIME = 20;

  const el = (id) => document.getElementById(id);
  const screens = {
    start: el('screen-start'),
    quiz: el('screen-quiz'),
    result: el('screen-result'),
  };

  let questions = [];
  let current = 0;
  let score = 0;
  let answered = false;
  let timerId = null;
  let timeLeft = QUESTION_TIME;
  let history = [];

  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.remove('active'));
    screens[name].classList.add('active');
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function clearTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function startTimer() {
    clearTimer();
    const enabled = el('optTimer').checked;
    const badge = el('timerBadge');
    if (!enabled) {
      badge.style.display = 'none';
      return;
    }
    badge.style.display = 'inline';
    timeLeft = QUESTION_TIME;
    badge.textContent = `${timeLeft}s`;
    badge.classList.remove('low');

    timerId = setInterval(() => {
      timeLeft--;
      badge.textContent = `${timeLeft}s`;
      if (timeLeft <= 5) badge.classList.add('low');
      if (timeLeft <= 0) {
        clearTimer();
        handleAnswer(-1); // Timed out
      }
    }, 1000);
  }

  function startQuiz() {
    const base = window.AWS_QUIZ_QUESTIONS || [];
    questions = el('optShuffle').checked ? shuffleArray(base) : base.slice();
    current = 0;
    score = 0;
    history = [];
    el('liveScore').textContent = '0';
    showScreen('quiz');
    renderQuestion();
  }

  function renderQuestion() {
    const q = questions[current];
    answered = false;

    el('qCounter').textContent = `Question ${current + 1} / ${questions.length}`;
    el('qCategory').textContent = q.category;
    el('questionText').textContent = q.question;
    el('progressFill').style.width = `${Math.round((current / questions.length) * 100)}%`;

    const exp = el('explanationBox');
    exp.classList.remove('visible');
    exp.innerHTML = '';

    const nextBtn = el('btnNext');
    nextBtn.disabled = true;
    nextBtn.textContent = current === questions.length - 1 ? 'See Results →' : 'Next Question →';

    const list = el('optionsList');
    list.innerHTML = '';
    q.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.innerHTML = `<span class="option-key">${LETTERS[idx]}</span><span></span>`;
      btn.querySelector('span:last-child').textContent = optText;
      btn.addEventListener('click', () => handleAnswer(idx));
      list.appendChild(btn);
    });

    startTimer();
  }

  function handleAnswer(selectedIdx) {
    if (answered) return;
    answered = true;
    clearTimer();

    const q = questions[current];
    const isCorrect = selectedIdx === q.answer;
    if (isCorrect) score++;
    el('liveScore').textContent = String(score);

    history.push({ question: q, selectedIdx, isCorrect });

    const buttons = el('optionsList').querySelectorAll('.option-btn');
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answer) btn.classList.add('correct');
      else if (idx === selectedIdx && !isCorrect) btn.classList.add('wrong');
    });

    const exp = el('explanationBox');
    const prefix = selectedIdx === -1
      ? `<strong style="color:var(--red);">Time's up!</strong> Correct answer: <strong>${LETTERS[q.answer]}. ${escapeHtml(q.options[q.answer])}</strong><br>`
      : isCorrect
        ? `<strong style="color:var(--green);">Correct!</strong> `
        : `<strong style="color:var(--red);">Not quite.</strong> Correct answer: <strong>${LETTERS[q.answer]}. ${escapeHtml(q.options[q.answer])}</strong><br>`;

    exp.innerHTML = `${prefix}${escapeHtml(q.explanation)}`;
    exp.classList.add('visible');

    el('btnNext').disabled = false;
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showResults() {
    clearTimer();
    el('progressFill').style.width = '100%';
    el('finalScore').textContent = `${score}/${questions.length}`;
    const pct = Math.round((score / questions.length) * 100);

    let heading = 'Great effort!';
    if (pct >= 90) heading = 'Cloud Champion!';
    else if (pct >= 75) heading = 'Strong AWS Fundamentals!';
    else if (pct >= 50) heading = 'Solid Start!';
    else heading = 'Keep Exploring AWS!';

    el('resultHeading').textContent = heading;
    el('resultSubtitle').textContent = `You scored ${pct}% (${score} out of ${questions.length} correct).`;

    const review = el('reviewList');
    review.style.display = 'grid';
    el('btnToggleReview').textContent = 'Hide Answer Review';
    review.innerHTML = '';

    history.forEach((item, idx) => {
      const div = document.createElement('div');
      div.className = `review-item ${item.isCorrect ? 'ok' : 'bad'}`;
      const chosen = item.selectedIdx === -1
        ? 'Timed out'
        : `${LETTERS[item.selectedIdx]}. ${item.question.options[item.selectedIdx]}`;
      div.innerHTML = `
        <div class="q">${idx + 1}. ${escapeHtml(item.question.question)}</div>
        <div>Your answer: <strong>${escapeHtml(chosen)}</strong></div>
        <div>Correct answer: <strong>${LETTERS[item.question.answer]}. ${escapeHtml(item.question.options[item.question.answer])}</strong></div>
        <div class="muted" style="margin-top:4px;">${escapeHtml(item.question.explanation)}</div>
      `;
      review.appendChild(div);
    });

    showScreen('result');
  }

  // Wire events
  el('totalQCount').textContent = String((window.AWS_QUIZ_QUESTIONS || []).length);
  el('btnStart').addEventListener('click', startQuiz);
  el('btnPlayAgain').addEventListener('click', startQuiz);
  el('btnQuit').addEventListener('click', () => {
    clearTimer();
    showScreen('start');
  });
  el('btnNext').addEventListener('click', () => {
    if (current < questions.length - 1) {
      current++;
      renderQuestion();
    } else {
      showResults();
    }
  });
  el('btnToggleReview').addEventListener('click', () => {
    const review = el('reviewList');
    const hidden = review.style.display === 'none';
    review.style.display = hidden ? 'grid' : 'none';
    el('btnToggleReview').textContent = hidden ? 'Hide Answer Review' : 'Show Answer Review';
  });
})();
