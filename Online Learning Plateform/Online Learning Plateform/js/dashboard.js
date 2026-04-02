document.addEventListener('DOMContentLoaded', () => {
  // sample data (replace with fetch from backend if available)
  const SAMPLE = {
    user: { name: 'Student' },
    courses: [
      { id: 1, title: 'Intro to JavaScript', progress: 72 },
      { id: 2, title: 'HTML & CSS Essentials', progress: 45 },
      { id: 3, title: 'Data Structures', progress: 20 }
    ],
    schedule: [
      { id: 1, date: '2025-12-01', title: 'Live Session: JS Async' },
      { id: 2, date: '2025-12-03', title: 'Assignment 2 Due' }
    ],
    assignments: [
      { id: 1, course: 'Intro to JavaScript', title: 'Quiz 1', due: '2025-12-03', status: 'pending' },
      { id: 2, course: 'Data Structures', title: 'Project Proposal', due: '2025-12-10', status: 'pending' },
    ],
    achievements: [
      { id: 1, title: 'First Course Completed' },
      { id: 2, title: 'Top Scorer Badge' }
    ]
  };

  // state load/save (localStorage)
  const storeKey = 'olp_dashboard_state';
  const saved = JSON.parse(localStorage.getItem(storeKey) || 'null');
  const state = saved || SAMPLE;

  // render functions
  document.getElementById('dashName').textContent = state.user.name || 'Learner';

  function renderCourses() {
    const el = document.getElementById('myCourses');
    el.innerHTML = '';
    state.courses.forEach(c => {
      const div = document.createElement('div');
      div.className = 'course-item';
      div.innerHTML = `
        <div class="thumb">${c.title.split(' ').map(w=>w[0]).slice(0,2).join('')}</div>
        <div class="meta">
          <h4>${c.title}</h4>
          <p>${c.progress}% complete</p>
        </div>
        <div style="min-width:80px;text-align:right">${c.progress}%</div>
      `;
      el.appendChild(div);
    });
  }

  function renderProgress() {
    const el = document.getElementById('progressList');
    el.innerHTML = '';
    state.courses.forEach(c => {
      const row = document.createElement('div');
      row.className = 'progress-row';
      row.innerHTML = `
        <div class="label"><span>${c.title}</span><span>${c.progress}%</span></div>
        <div class="progress-bar"><i style="width:${c.progress}%;"></i></div>
      `;
      el.appendChild(row);
    });
  }

  function renderSchedule() {
    const el = document.getElementById('schedule');
    el.innerHTML = '';
    state.schedule.forEach(s => {
      const item = document.createElement('div');
      item.className = 'schedule-item';
      item.innerHTML = `<div>${s.title}</div><div class="text-muted">${s.date}</div>`;
      el.appendChild(item);
    });
    const up = document.getElementById('upcomingList');
    up.innerHTML = state.schedule.map(s => `<li>${s.date} — ${s.title}</li>`).join('');
  }

  function saveState() { localStorage.setItem(storeKey, JSON.stringify(state)); }

  function renderAssignments() {
    const el = document.getElementById('assignments');
    el.innerHTML = '';
    state.assignments.forEach(a => {
      const item = document.createElement('div');
      item.className = 'assignment-item';
      item.innerHTML = `
        <div>
          <strong>${a.title}</strong><div class="text-muted">${a.course} • due ${a.due}</div>
        </div>
        <div class="actions">
          <button class="btn-assign ${a.status==='done'?'btn-complete':'btn-ghost'}" data-id="${a.id}">
            ${a.status==='done' ? 'Completed' : 'Mark Done'}
          </button>
          ${a.status==='late' ? '<button class="btn-assign btn-late" disabled>Late</button>' : ''}
        </div>
      `;
      el.appendChild(item);
    });

    // attach listeners
    el.querySelectorAll('.btn-assign').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.id);
        const a = state.assignments.find(x => x.id === id);
        if (!a) return;
        a.status = a.status === 'done' ? 'pending' : 'done';
        saveState(); renderAssignments(); renderCourses(); renderProgress();
      });
    });
  }

  function renderAchievements() {
    const el = document.getElementById('achievements');
    el.innerHTML = '';
    state.achievements.forEach(ac => {
      const badge = document.createElement('div');
      badge.className = 'achievement-badge';
      badge.innerHTML = `<i class="fas fa-award" style="color:var(--accent)"></i> ${ac.title}`;
      el.appendChild(badge);
    });
  }

  // initial render
  renderCourses();
  renderProgress();
  renderSchedule();
  renderAssignments();
  renderAchievements();
});