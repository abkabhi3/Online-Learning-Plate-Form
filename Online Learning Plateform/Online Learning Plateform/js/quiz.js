(async () => {
  const apiBase = 'http://localhost:3000/api';
  
  // DOM elements
  const startBtn = document.getElementById('startQuiz');
  const quizContainer = document.getElementById('quizContainer') || document.querySelector('#quizSection');
  
  let questions = [];
  let answers = {}; // { id: selectedOptionIndex }
  let current = 0;

  async function loadQuiz() {
    try {
      const res = await fetch(`${apiBase}/quiz`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      questions = data.questions || [];
      
      if (questions.length === 0) {
        alert('No questions loaded. Ensure backend is running.');
        return;
      }

      renderQuizUI();
      renderQuestion();
    } catch (err) {
      console.error('Failed to load quiz:', err);
      alert('❌ Backend not reachable. Ensure:\n1. Backend running on http://localhost:3000\n2. Data folder has quiz.json');
    }
  }

  function renderQuizUI() {
    if (!quizContainer) return;
    
    quizContainer.innerHTML = `
      <div class="quiz-app" style="max-width:600px;margin:0 auto;padding:1rem">
        <div id="quizHeader" style="margin-bottom:1rem">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <h2>Quiz</h2>
            <span id="progress" style="color:#6b7280">Question 0 / ${questions.length}</span>
          </div>
        </div>

        <div id="questionCard" style="background:#fff;padding:1.5rem;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,0.08);margin-bottom:1rem"></div>

        <div style="display:flex;gap:0.5rem;justify-content:space-between">
          <button id="prevBtn" class="btn btn-ghost" style="padding:0.5rem 1rem">← Previous</button>
          <div style="display:flex;gap:0.5rem">
            <button id="nextBtn" class="btn btn-ghost" style="padding:0.5rem 1rem">Next →</button>
            <button id="submitBtn" class="btn btn-primary" style="display:none;padding:0.5rem 1rem">Submit Quiz</button>
          </div>
        </div>

        <div id="resultArea" style="display:none;margin-top:1.5rem"></div>
      </div>
    `;
  }

  function renderQuestion() {
    const q = questions[current];
    const card = document.getElementById('questionCard');
    if (!card) return;

    card.innerHTML = `
      <h3 style="margin-top:0;color:#0b1220">${q.question}</h3>
      <div id="optionsArea" style="display:flex;flex-direction:column;gap:0.5rem"></div>
    `;

    const opts = document.getElementById('optionsArea');
    q.options.forEach((opt, idx) => {
      const checked = answers[q.id] === idx;
      const label = document.createElement('label');
      label.style.cssText = 'display:flex;align-items:center;gap:0.5rem;padding:0.75rem;border-radius:10px;border:1px solid rgba(11,17,30,0.06);cursor:pointer;transition:all 0.12s';
      label.innerHTML = `
        <input type="radio" name="q${q.id}" value="${idx}" ${checked ? 'checked' : ''} style="cursor:pointer" />
        <span>${opt}</span>
      `;
      label.addEventListener('mouseenter', () => label.style.background = 'rgba(43,142,246,0.02)');
      label.addEventListener('mouseleave', () => label.style.background = '');
      label.querySelector('input').addEventListener('change', () => {
        answers[q.id] = idx;
      });
      opts.appendChild(label);
    });

    updateControls();
  }

  function updateControls() {
    const prev = document.getElementById('prevBtn');
    const next = document.getElementById('nextBtn');
    const submit = document.getElementById('submitBtn');
    const progress = document.getElementById('progress');

    if (prev) prev.disabled = current === 0;
    if (next) next.disabled = current === questions.length - 1;
    if (submit) submit.style.display = current === questions.length - 1 ? 'inline-flex' : 'none';
    if (progress) progress.textContent = `Question ${current + 1} / ${questions.length}`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('click', (e) => {
      if (e.target.id === 'prevBtn' && current > 0) { current--; renderQuestion(); }
      if (e.target.id === 'nextBtn' && current < questions.length - 1) { current++; renderQuestion(); }
      if (e.target.id === 'submitBtn') submitQuiz();
    });
  });

  async function submitQuiz() {
    const unanswered = questions.filter(q => !(q.id in answers));
    if (unanswered.length > 0 && !confirm(`${unanswered.length} questions unanswered. Submit anyway?`)) return;

    const payload = { answers: questions.map(q => ({ id: q.id, answer: answers[q.id] ?? null })) };

    try {
      const res = await fetch(`${apiBase}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await res.json();
      showResult(result);
    } catch (err) {
      alert('Submission failed: ' + err.message);
    }
  }

  function showResult(result) {
    const card = document.getElementById('questionCard');
    const controls = document.querySelectorAll('button');
    const resultArea = document.getElementById('resultArea');

    if (card) card.style.display = 'none';
    controls.forEach(b => b.style.display = 'none');

    resultArea.style.display = 'block';
    resultArea.innerHTML = `
      <div style="background:linear-gradient(90deg,#2b8ef6,#7b61ff);color:#fff;padding:1.5rem;border-radius:12px;text-align:center;margin-bottom:1rem">
        <h2 style="margin:0;font-size:2rem">${result.score}%</h2>
        <p style="margin:0.5rem 0 0 0;font-size:1.1rem">Correct: ${result.correctCount} / ${result.total}</p>
      </div>

      <div id="detailsList" style="display:flex;flex-direction:column;gap:0.75rem"></div>

      <button onclick="location.reload()" style="width:100%;padding:0.75rem;background:#2b8ef6;color:#fff;border:0;border-radius:10px;font-weight:700;cursor:pointer;margin-top:1rem">Retake Quiz</button>
    `;

    const details = document.getElementById('detailsList');
    result.details.forEach(d => {
      const q = questions.find(x => x.id === d.id);
      const item = document.createElement('div');
      item.style.cssText = 'padding:1rem;border-radius:10px;border-left:4px solid ' + (d.correct ? '#22c55e' : '#ef4444') + ';background:' + (d.correct ? 'rgba(34,197,94,0.04)' : 'rgba(239,68,68,0.04)');
      item.innerHTML = `
        <strong>${q.question}</strong>
        <div style="margin-top:0.5rem;font-size:0.9rem">
          Your: <span style="color:${d.correct ? '#22c55e' : '#ef4444'}">${q.options[d.userAnswer] || 'Not answered'}</span>
          ${!d.correct ? `<br>Correct: <span style="color:#22c55e">${q.options[d.correctIndex]}</span>` : ''}
        </div>
      `;
      details.appendChild(item);
    });
  }

  // Start quiz on button click or auto-load
  if (startBtn) startBtn.addEventListener('click', loadQuiz);
  else loadQuiz(); // auto-load if no start button
})();
