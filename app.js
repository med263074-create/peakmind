// ==========================
// PEAKMIND APP - app.js
// ==========================

// ===== USER SYSTEM =====
const PeakMind = {

  // Get current user
  getUser() {
    return JSON.parse(
      localStorage.getItem('peakmind_user') || 'null'
    );
  },

  // Save user
  saveUser(user) {
    localStorage.setItem(
      'peakmind_user',
      JSON.stringify(user)
    );
  },

  // Check if logged in
  isLoggedIn() {
    return this.getUser() !== null;
  },

  // Register new user
  register(name, email, password, grade) {
    const users = JSON.parse(
      localStorage.getItem('peakmind_users') || '[]'
    );

    if (users.find(u => u.email === email)) {
      return { success: false, error: 'Email already registered.' };
    }

    const user = {
      id: Date.now().toString(),
      name,
      email,
      password,
      grade,
      avatar: '🎓',
      points: 0,
      streak: 0,
      lastStudied: null,
      achievements: [],
      studiedSubjects: {},
      quizzesDone: 0,
      joinDate: new Date().toLocaleDateString(),
      goals: [],
      exams: []
    };

    users.push(user);
    localStorage.setItem(
      'peakmind_users',
      JSON.stringify(users)
    );
    this.saveUser(user);

    return { success: true, user };
  },

  // Login user
  login(email, password) {
    const users = JSON.parse(
      localStorage.getItem('peakmind_users') || '[]'
    );

    const user = users.find(
      u => u.email === email && u.password === password
    );

    if (!user) {
      return {
        success: false,
        error: 'Wrong email or password.'
      };
    }

    this.saveUser(user);
    return { success: true, user };
  },

  // Logout
  logout() {
    localStorage.removeItem('peakmind_user');
    window.location.href = 'login.html';
  },

  // Update user points
  addPoints(amount) {
    const user = this.getUser();
    if (!user) return;

    user.points += amount;
    user.quizzesDone++;

    const users = JSON.parse(
      localStorage.getItem('peakmind_users') || '[]'
    );
    const index = users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      users[index] = user;
      localStorage.setItem(
        'peakmind_users',
        JSON.stringify(users)
      );
    }

    this.saveUser(user);
    this.checkAchievements(user);
  },

  // Update streak
  updateStreak() {
    const user = this.getUser();
    if (!user) return;

    const today = new Date().toDateString();
    const yesterday = new Date(
      Date.now() - 86400000
    ).toDateString();

    if (user.lastStudied === today) return;
    if (user.lastStudied === yesterday) {
      user.streak++;
    } else {
      user.streak = 1;
    }

    user.lastStudied = today;

    const users = JSON.parse(
      localStorage.getItem('peakmind_users') || '[]'
    );
    const index = users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      users[index] = user;
      localStorage.setItem(
        'peakmind_users',
        JSON.stringify(users)
      );
    }

    this.saveUser(user);
  },

  // Check achievements
  checkAchievements(user) {
    const achievements = [];

    if (user.points >= 100 &&
        !user.achievements.includes('first_100')) {
      achievements.push('first_100');
      this.showAchievement('🏆', 'First 100 Points!');
    }

    if (user.streak >= 7 &&
        !user.achievements.includes('week_streak')) {
      achievements.push('week_streak');
      this.showAchievement('🔥', '7 Day Streak!');
    }

    if (user.quizzesDone >= 10 &&
        !user.achievements.includes('quiz_master')) {
      achievements.push('quiz_master');
      this.showAchievement('🧠', 'Quiz Master!');
    }

    if (achievements.length > 0) {
      user.achievements.push(...achievements);
      this.saveUser(user);
    }
  },

  // Show achievement popup
  showAchievement(icon, title) {
    const popup = document.createElement('div');
    popup.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #1a1a1a, #242424);
      border: 2px solid #f0a500;
      border-radius: 15px;
      padding: 20px 25px;
      display: flex;
      align-items: center;
      gap: 15px;
      z-index: 9999;
      box-shadow: 0 20px 60px rgba(0,0,0,0.5);
      animation: slideIn 0.5s ease;
      max-width: 300px;
    `;

    popup.innerHTML = `
      <span style="font-size:36px;">${icon}</span>
      <div>
        <div style="color:#f0a500;font-weight:700;
          font-size:12px;text-transform:uppercase;
          letter-spacing:1px;">Achievement Unlocked!</div>
        <div style="color:white;font-weight:700;
          font-size:16px;margin-top:3px;">${title}</div>
      </div>
    `;

    document.body.appendChild(popup);

    setTimeout(() => {
      popup.style.opacity = '0';
      popup.style.transform = 'translateX(100px)';
      popup.style.transition = 'all 0.5s ease';
      setTimeout(() => popup.remove(), 500);
    }, 3000);
  }
};

// Make globally available
window.PeakMind = PeakMind;

// ===== AUTH FORMS =====
function initLogin() {
  const form = document.querySelector('.auth-form');
  if (!form || !document.getElementById('login-email')) {
    return;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById(
      'login-email'
    )?.value;
    const password = document.getElementById(
      'login-password'
    )?.value;
    const errorEl = document.getElementById('auth-error');
    const submitBtn = form.querySelector('.auth-submit');

    if (submitBtn) submitBtn.textContent = 'Logging in...';

    setTimeout(() => {
      const result = PeakMind.login(email, password);

      if (result.success) {
        PeakMind.updateStreak();
        window.location.href = 'dashboard.html';
      } else {
        if (errorEl) {
          errorEl.textContent = result.error;
          errorEl.classList.add('show');
        }
        if (submitBtn) submitBtn.textContent = 'Login';
      }
    }, 800);
  });
}

function initRegister() {
  const form = document.querySelector('.auth-form');
  if (!form || !document.getElementById('reg-name')) {
    return;
  }

  const passwordInput = document.getElementById(
    'reg-password'
  );
  const strengthFill = document.querySelector(
    '.strength-fill'
  );
  const strengthText = document.querySelector(
    '.strength-text'
  );

  if (passwordInput && strengthFill) {
    passwordInput.addEventListener('input', () => {
      const val = passwordInput.value;
      let strength = 0;

      if (val.length >= 8) strength++;
      if (/[A-Z]/.test(val)) strength++;
      if (/[0-9]/.test(val)) strength++;
      if (/[^A-Za-z0-9]/.test(val)) strength++;

      strengthFill.className = 'strength-fill';
      if (strength <= 1) {
        strengthFill.classList.add('weak');
        if (strengthText) strengthText.textContent = 'Weak';
      } else if (strength <= 2) {
        strengthFill.classList.add('medium');
        if (strengthText) {
          strengthText.textContent = 'Medium';
        }
      } else {
        strengthFill.classList.add('strong');
        if (strengthText) {
          strengthText.textContent = 'Strong 💪';
        }
      }
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById(
      'reg-name'
    )?.value;
    const email = document.getElementById(
      'reg-email'
    )?.value;
    const password = document.getElementById(
      'reg-password'
    )?.value;
    const grade = document.getElementById(
      'reg-grade'
    )?.value;
    const errorEl = document.getElementById('auth-error');
    const successEl = document.getElementById(
      'auth-success'
    );
    const submitBtn = form.querySelector('.auth-submit');

    if (submitBtn) {
      submitBtn.textContent = 'Creating account...';
    }

    setTimeout(() => {
      const result = PeakMind.register(
        name, email, password, grade
      );

      if (result.success) {
        if (successEl) {
          successEl.textContent =
            `Welcome to PeakMind, ${name}! 🎉 Redirecting...`;
          successEl.classList.add('show');
        }
        if (errorEl) errorEl.classList.remove('show');
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 1500);
      } else {
        if (errorEl) {
          errorEl.textContent = result.error;
          errorEl.classList.add('show');
        }
        if (submitBtn) {
          submitBtn.textContent = 'Create Account';
        }
      }
    }, 800);
  });
}

// ===== GRADE CALCULATOR =====
function initGradeCalculator() {
  const container = document.querySelector(
    '.grade-calculator'
  );
  if (!container) return;

  let subjects = JSON.parse(
    localStorage.getItem('peakmind_grades') || '[]'
  );

  if (subjects.length === 0) {
    subjects = [
      { name: 'Mathematics', score: '', weight: 1 },
      { name: 'Physics', score: '', weight: 1 },
      { name: 'English', score: '', weight: 1 }
    ];
  }

  function getGradeLetter(score) {
    const s = parseFloat(score);
    if (isNaN(s)) return '-';
    if (s >= 90) return 'A+';
    if (s >= 85) return 'A';
    if (s >= 80) return 'A-';
    if (s >= 75) return 'B+';
    if (s >= 70) return 'B';
    if (s >= 65) return 'B-';
    if (s >= 60) return 'C+';
    if (s >= 55) return 'C';
    if (s >= 50) return 'C-';
    if (s >= 45) return 'D';
    return 'F';
  }

  function getGradeClass(letter) {
    if (letter.startsWith('A')) return 'a';
    if (letter.startsWith('B')) return 'b';
    if (letter.startsWith('C')) return 'c';
    if (letter.startsWith('D')) return 'd';
    return 'f';
  }

  function calcGPA() {
    const scores = subjects.filter(
      s => s.score !== ''
    );
    if (scores.length === 0) return 0;

    const total = scores.reduce((sum, s) => {
      return sum + (parseFloat(s.score) * s.weight);
    }, 0);
    const weights = scores.reduce(
      (sum, s) => sum + s.weight, 0
    );

    return (total / weights).toFixed(1);
  }

  function render() {
    container.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'grade-row';
    header.style.cssText =
      'font-size:12px;color:#888;font-weight:700;' +
      'text-transform:uppercase;letter-spacing:1px;';
    header.innerHTML = `
      <span>Subject</span>
      <span style="text-align:center;">Score (%)</span>
      <span style="text-align:center;">Grade</span>
      <span></span>
    `;
    container.appendChild(header);

    subjects.forEach((subject, i) => {
      const row = document.createElement('div');
      row.className = 'grade-row';

      const letter = getGradeLetter(subject.score);
      const cls = getGradeClass(letter);

      row.innerHTML = `
        <input
          type="text"
          class="grade-input"
          value="${subject.name}"
          placeholder="Subject name"
          data-field="name"
          data-index="${i}"
        />
        <input
          type="number"
          class="grade-input"
          value="${subject.score}"
          placeholder="0-100"
          min="0"
          max="100"
          data-field="score"
          data-index="${i}"
        />
        <div class="grade-result ${cls}">
          ${letter}
        </div>
        <button class="remove-btn"
          data-index="${i}">×</button>
      `;

      container.appendChild(row);
    });

    const addBtn = document.createElement('button');
    addBtn.className = 'add-subject-btn';
    addBtn.textContent = '+ Add Subject';
    container.appendChild(addBtn);

    const gpaEl = document.querySelector('.gpa-number');
    if (gpaEl) gpaEl.textContent = calcGPA();

    const gpaGrade = document.querySelector('.gpa-grade');
    if (gpaGrade) {
      const g = parseFloat(calcGPA());
      gpaGrade.textContent = getGradeLetter(g);
    }

    localStorage.setItem(
      'peakmind_grades',
      JSON.stringify(subjects)
    );
  }

  container.addEventListener('input', (e) => {
    const index = parseInt(e.target.dataset.index);
    const field = e.target.dataset.field;
    if (isNaN(index) || !field) return;
    subjects[index][field] = e.target.value;
    render();
  });

  container.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-btn')) {
      const index = parseInt(e.target.dataset.index);
      subjects.splice(index, 1);
      render();
    }

    if (e.target.classList.contains('add-subject-btn')) {
      subjects.push({ name: '', score: '', weight: 1 });
      render();
    }
  });

  render();
}

// ===== EXAM COUNTDOWN =====
function initCountdown() {
  const countdownDisplay = document.querySelector(
    '.countdown-display'
  );
  if (!countdownDisplay) return;

  let exams = JSON.parse(
    localStorage.getItem('peakmind_exams') || '[]'
  );

  if (exams.length === 0) {
    const today = new Date();
    exams = [
      {
        name: 'Mathematics Exam',
        icon: '📐',
        date: new Date(
          today.getTime() + 14 * 86400000
        ).toISOString().split('T')[0]
      },
      {
        name: 'Physics Exam',
        icon: '⚛️',
        date: new Date(
          today.getTime() + 21 * 86400000
        ).toISOString().split('T')[0]
      },
      {
        name: 'English Exam',
        icon: '📝',
        date: new Date(
          today.getTime() + 30 * 86400000
        ).toISOString().split('T')[0]
      }
    ];
    localStorage.setItem(
      'peakmind_exams',
      JSON.stringify(exams)
    );
  }

  let activeExam = exams[0];
  let countdownInterval = null;

  function updateCountdown() {
    if (!activeExam) return;

    const now = new Date();
    const target = new Date(activeExam.date + 'T00:00:00');
    const diff = target - now;

    if (diff <= 0) {
      countdownDisplay.innerHTML =
        '<div style="color:var(--gold);font-size:24px;' +
        'font-weight:700;">📝 Exam Day!</div>';
      return;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor(
      (diff % 86400000) / 3600000
    );
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const secsEl = document.getElementById('cd-secs');

    if (daysEl) daysEl.textContent =
      String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent =
      String(hours).padStart(2, '0');
    if (minsEl) minsEl.textContent =
      String(mins).padStart(2, '0');
    if (secsEl) secsEl.textContent =
      String(secs).padStart(2, '0');
  }

  function renderExams() {
    const list = document.querySelector('.exam-list');
    if (!list) return;

    list.innerHTML = '';

    exams.forEach((exam, i) => {
      const date = new Date(exam.date + 'T00:00:00');
      const now = new Date();
      const daysLeft = Math.ceil(
        (date - now) / 86400000
      );

      const item = document.createElement('div');
      item.className = 'exam-item' +
        (exam === activeExam ? ' active' : '');
      item.innerHTML = `
        <span class="exam-icon">${exam.icon}</span>
        <div class="exam-info">
          <div class="exam-name">${exam.name}</div>
          <div class="exam-date">${exam.date}</div>
        </div>
        <div class="exam-days">
          ${daysLeft > 0 ? daysLeft : 'Today'}
          <span>${daysLeft > 0 ? 'days left' : ''}</span>
        </div>
      `;

      item.addEventListener('click', () => {
        activeExam = exam;
        clearInterval(countdownInterval);
        countdownInterval = setInterval(
          updateCountdown, 1000
        );
        updateCountdown();
        renderExams();
      });

      list.appendChild(item);
    });
  }

  const addExamForm = document.querySelector(
    '.add-exam-form'
  );
  if (addExamForm) {
    addExamForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById(
        'exam-name'
      )?.value;
      const date = document.getElementById(
        'exam-date'
      )?.value;
      const icon = document.getElementById(
        'exam-icon'
      )?.value || '📝';

      if (name && date) {
        exams.push({ name, date, icon });
        exams.sort(
          (a, b) => new Date(a.date) - new Date(b.date)
        );
        localStorage.setItem(
          'peakmind_exams',
          JSON.stringify(exams)
        );
        renderExams();
        addExamForm.reset();
      }
    });
  }

  renderExams();
  updateCountdown();
  countdownInterval = setInterval(updateCountdown, 1000);
}

// ===== MUSIC PLAYER =====
const playlist = [
  {
    title: 'Lo-Fi Study Beats',
    artist: 'Study Music',
    category: 'Lo-Fi',
    duration: '∞',
    url: 'https://www.youtube.com/watch?v=jfKfPfyJRdk'
  },
  {
    title: 'Deep Focus',
    artist: 'Concentration Music',
    category: 'Focus',
    duration: '∞',
    url: 'https://www.youtube.com/watch?v=b1HDXjhXR-Y'
  },
  {
    title: 'Rain Sounds',
    artist: 'Nature Sounds',
    category: 'Nature',
    duration: '∞',
    url: 'https://www.youtube.com/watch?v=mPZkdNFkNps'
  },
  {
    title: 'Classical Study',
    artist: 'Classical Music',
    category: 'Classical',
    duration: '∞',
    url: 'https://www.youtube.com/watch?v=jgpJVI3tDbY'
  },
  {
    title: 'White Noise',
    artist: 'Ambient Sounds',
    category: 'Ambient',
    duration: '∞',
    url: 'https://www.youtube.com/watch?v=nMfPqeZjc2c'
  },
  {
    title: 'Piano for Studying',
    artist: 'Piano Music',
    category: 'Classical',
    duration: '∞',
    url: 'https://www.youtube.com/watch?v=_Yhyp-_hX2s'
  }
];

let currentTrack = 0;
let isPlaying = false;

function initMusicPlayer() {
  const playerEl = document.querySelector('.music-player');
  if (!playerEl) return;

  renderPlaylist();
  loadTrack(0);

  const playBtn = document.getElementById('play-btn');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  if (playBtn) {
    playBtn.addEventListener('click', togglePlay);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentTrack =
        (currentTrack - 1 + playlist.length) %
        playlist.length;
      loadTrack(currentTrack);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentTrack =
        (currentTrack + 1) % playlist.length;
      loadTrack(currentTrack);
    });
  }

  const catBtns = document.querySelectorAll(
    '.music-cat-btn'
  );
  catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      catBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterPlaylist(btn.dataset.cat);
    });
  });
}

function loadTrack(index) {
  currentTrack = index;
  const track = playlist[index];

  const titleEl = document.querySelector('.music-title');
  const artistEl = document.querySelector('.music-artist');

  if (titleEl) titleEl.textContent = track.title;
  if (artistEl) artistEl.textContent = track.artist;

  updateActivePlaylistItem(index);
}

function togglePlay() {
  isPlaying = !isPlaying;

  const playBtn = document.getElementById('play-btn');
  const bars = document.querySelectorAll('.bar');

  if (playBtn) {
    playBtn.textContent = isPlaying ? '⏸' : '▶';
  }

  bars.forEach(bar => {
    if (isPlaying) {
      bar.classList.add('playing');
    } else {
      bar.classList.remove('playing');
    }
  });

  if (isPlaying) {
    const track = playlist[currentTrack];
    window.open(track.url, '_blank');
  }
}

function renderPlaylist() {
  const listEl = document.querySelector('.music-playlist');
  if (!listEl) return;

  listEl.innerHTML = '';

  playlist.forEach((track, i) => {
    const item = document.createElement('div');
    item.className = 'playlist-item' +
      (i === currentTrack ? ' active' : '');
    item.innerHTML = `
      <span class="pi-num">${i + 1}</span>
      <div class="pi-info">
        <div class="pi-title">${track.title}</div>
        <div class="pi-category">${track.category}</div>
      </div>
      <span class="pi-duration">${track.duration}</span>
    `;

    item.addEventListener('click', () => {
      loadTrack(i);
      isPlaying = false;
      togglePlay();
    });

    listEl.appendChild(item);
  });
}

function updateActivePlaylistItem(index) {
  document.querySelectorAll('.playlist-item').forEach(
    (item, i) => {
      item.classList.toggle('active', i === index);
    }
  );
}

function filterPlaylist(category) {
  const items = document.querySelectorAll(
    '.playlist-item'
  );
  items.forEach((item, i) => {
    if (category === 'all' ||
        playlist[i].category === category) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  });
}

// ===== GOALS TRACKER =====
function initGoals() {
  const goalsList = document.querySelector('.goals-list');
  if (!goalsList) return;

  let goals = JSON.parse(
    localStorage.getItem('peakmind_goals') || '[]'
  );

  if (goals.length === 0) {
    goals = [
      {
        id: 1,
        title: 'Score 90% in Math exam',
        deadline: 'Dec 2024',
        progress: 65,
        completed: false
      },
      {
        id: 2,
        title: 'Complete 30 quiz sessions',
        deadline: 'Jan 2025',
        progress: 40,
        completed: false
      },
      {
        id: 3,
        title: 'Study every day for 30 days',
        deadline: 'Dec 2024',
        progress: 80,
        completed: false
      }
    ];
    localStorage.setItem(
      'peakmind_goals',
      JSON.stringify(goals)
    );
  }

  function renderGoals() {
    goalsList.innerHTML = '';

    goals.forEach((goal, i) => {
      const item = document.createElement('div');
      item.className = 'goal-item' +
        (goal.completed ? ' completed' : '');
      item.innerHTML = `
        <div class="goal-header">
          <div class="goal-check"
            data-index="${i}">
            ${goal.completed ? '✓' : ''}
          </div>
          <div class="goal-title">${goal.title}</div>
          <div class="goal-deadline">
            📅 ${goal.deadline}
          </div>
        </div>
        <div class="goal-progress">
          <div class="goal-bar">
            <div class="goal-fill"
              style="width:${goal.progress}%">
            </div>
          </div>
          <span class="goal-percent">
            ${goal.progress}% complete
          </span>
        </div>
      `;
      goalsList.appendChild(item);
    });
  }

  goalsList.addEventListener('click', (e) => {
    const check = e.target.closest('.goal-check');
    if (check) {
      const i = parseInt(check.dataset.index);
      goals[i].completed = !goals[i].completed;
      if (goals[i].completed) goals[i].progress = 100;
      localStorage.setItem(
        'peakmind_goals',
        JSON.stringify(goals)
      );
      renderGoals();
    }
  });

  const addForm = document.querySelector('.add-goal-form');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = addForm.querySelector(
        '.add-goal-input'
      );
      if (input && input.value.trim()) {
        goals.push({
          id: Date.now(),
          title: input.value.trim(),
          deadline: 'No deadline',
          progress: 0,
          completed: false
        });
        localStorage.setItem(
          'peakmind_goals',
          JSON.stringify(goals)
        );
        input.value = '';
        renderGoals();
      }
    });
  }

  renderGoals();
}

// ===== STREAK TRACKER =====
function initStreak() {
  const calendar = document.querySelector(
    '.streak-calendar'
  );
  if (!calendar) return;

  const user = PeakMind.getUser();
  const streak = user ? user.streak : 7;

  const streakNumberEl = document.querySelector(
    '.streak-number'
  );
  if (streakNumberEl) {
    streakNumberEl.textContent = streak;
  }

  const today = new Date();
  const days = ['S','M','T','W','T','F','S'];

  for (let week = 0; week < 5; week++) {
    for (let day = 0; day < 7; day++) {
      const date = new Date(today);
      const dayIndex = week * 7 + day;
      const diff = dayIndex - 28;
      date.setDate(today.getDate() + diff);

      const dayEl = document.createElement('div');
      dayEl.className = 'streak-day';

      const isToday = date.toDateString() === today.toDateString();
      const isPast = date < today;
      const isInStreak = diff >= -streak && diff < 0;

      if (isToday) dayEl.classList.add('today');
      if (isInStreak || (isToday && streak > 0)) {
        dayEl.classList.add('active');
      }

      dayEl.textContent = date.getDate();
      calendar.appendChild(dayEl);
    }
  }
}

// ===== PROFILE PAGE =====
function initProfile() {
  const profilePage = document.querySelector(
    '.profile-page'
  );
  if (!profilePage) return;

  const user = PeakMind.getUser();

  if (user) {
    const nameEl = document.querySelector('.profile-name');
    if (nameEl) {
      nameEl.innerHTML =
        `Hi, <span>${user.name}</span> 👋`;
    }

    const gradeEl = document.querySelector('.profile-grade');
    if (gradeEl) {
      gradeEl.textContent =
        `${user.grade} Student | Joined ${user.joinDate}`;
    }

    const pointsEl = document.querySelectorAll('.ps-number');
    if (pointsEl[0]) pointsEl[0].textContent = user.points;
    if (pointsEl[1]) pointsEl[1].textContent = user.streak;
    if (pointsEl[2]) {
      pointsEl[2].textContent = user.quizzesDone;
    }
  }

  initStreak();
  initGradeCalculator();
  initGoals();
}

// ===== TIPS GENERATOR =====
function initTipsGenerator() {
  const tipsEl = document.querySelector('.tips-container');
  if (!tipsEl) return;

  const tips = {
    math: [
      "Practice 10 problems every morning before school.",
      "Always show your working step by step.",
      "Teach a concept to a friend to test your understanding.",
      "Create formula flashcards and review them weekly.",
      "Do past exam papers under timed conditions.",
      "Never skip steps to save time - it causes mistakes.",
      "Review mistakes immediately after getting them wrong.",
      "Study math daily for 30 minutes rather than 3 hours weekly."
    ],
    science: [
      "Draw diagrams for every concept you learn.",
      "Connect theory to real world examples.",
      "Use the Cornell note-taking method.",
      "Create mind maps for complex topics.",
      "Explain concepts out loud to yourself.",
      "Watch documentaries to visualize concepts.",
      "Memorize units and always check them in problems.",
      "Group related concepts together when studying."
    ],
    general: [
      "Study your hardest subject when your energy is highest.",
      "Take a 5 minute break every 25 minutes of studying.",
      "Drink water before and during study sessions.",
      "Sleep 8-9 hours every night for optimal memory.",
      "Review new material within 24 hours of learning it.",
      "Turn off all notifications during study sessions.",
      "Study in the same place every day to build habit.",
      "Set a specific goal before every study session.",
      "Use the 'teach it back' method for complex topics.",
      "Exercise before studying to boost brain performance."
    ],
    exam: [
      "Start revision at least 2 weeks before the exam.",
      "Practice past papers under real exam conditions.",
      "Focus on your weak areas more than your strong ones.",
      "Get 8-9 hours sleep the night before the exam.",
      "Eat a proper breakfast on exam day.",
      "Read all questions before starting the exam.",
      "Manage your time - don't spend too long on one question.",
      "Check your work if you finish early."
    ]
  };

  let currentCategory = 'general';
  let tipIndex = 0;

  function showTip() {
    const tipList = tips[currentCategory];
    const tipEl = document.querySelector('.current-tip');
    const counterEl = document.querySelector('.tip-counter');

    if (tipEl) {
      tipEl.style.opacity = '0';
      setTimeout(() => {
        tipEl.textContent = tipList[tipIndex];
        tipEl.style.opacity = '1';
      }, 300);
    }

    if (counterEl) {
      counterEl.textContent =
        `${tipIndex + 1} / ${tipList.length}`;
    }
  }

  const catBtns = document.querySelectorAll(
    '.tip-cat-btn'
  );
  catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      catBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.category;
      tipIndex = 0;
      showTip();
    });
  });

  const nextTipBtn = document.getElementById(
    'next-tip-btn'
  );
  const prevTipBtn = document.getElementById(
    'prev-tip-btn'
  );
  const randomBtn = document.getElementById('random-tip-btn');

  if (nextTipBtn) {
    nextTipBtn.addEventListener('click', () => {
      const list = tips[currentCategory];
      tipIndex = (tipIndex + 1) % list.length;
      showTip();
    });
  }

  if (prevTipBtn) {
    prevTipBtn.addEventListener('click', () => {
      const list = tips[currentCategory];
      tipIndex =
        (tipIndex - 1 + list.length) % list.length;
      showTip();
    });
  }

  if (randomBtn) {
    randomBtn.addEventListener('click', () => {
      const cats = Object.keys(tips);
      currentCategory = cats[
        Math.floor(Math.random() * cats.length)
      ];
      catBtns.forEach(b => {
        b.classList.toggle(
          'active',
          b.dataset.category === currentCategory
        );
      });
      const list = tips[currentCategory];
      tipIndex = Math.floor(Math.random() * list.length);
      showTip();
    });
  }

  showTip();
}

// ===== UPDATE NAVBAR FOR LOGIN STATUS =====
function updateNavForAuth() {
  const user = PeakMind.getUser();
  const nav = document.querySelector('nav ul');
  if (!nav) return;

  const existingAuth = nav.querySelector('.auth-nav');
  if (existingAuth) existingAuth.remove();

  const authLi = document.createElement('li');
  authLi.className = 'auth-nav';

  if (user) {
    authLi.innerHTML = `
      <a href="profile.html"
        style="color:var(--gold);">
        👤 ${user.name.split(' ')[0]}
      </a>
    `;
  } else {
    authLi.innerHTML = `
      <a href="login.html"
        style="background:var(--gold);
        color:#0f0f0f;padding:8px 18px;
        border-radius:20px;font-weight:700;">
        Login
      </a>
    `;
  }

  nav.appendChild(authLi);
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
  updateNavForAuth();
  initLogin();
  initRegister();
  initProfile();
  initCountdown();
  initMusicPlayer();
  initGoals();
  initTipsGenerator();

  if (PeakMind.isLoggedIn()) {
    PeakMind.updateStreak();
  }
});