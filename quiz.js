// ===========================
// PEAKMIND TOOLS - quiz.js
// ===========================

// ===== QUIZ DATA =====
const quizData = {
  math: [
    {
      question: "What is the value of π (pi) to 2 decimal places?",
      options: ["3.14", "3.41", "3.12", "3.16"],
      correct: 0,
      explanation: "Pi (π) ≈ 3.14159... rounded to 2 decimal places is 3.14"
    },
    {
      question: "What is the Pythagorean theorem?",
      options: ["a + b = c", "a² + b² = c²", "a × b = c²", "a² - b² = c"],
      correct: 1,
      explanation: "The Pythagorean theorem states that in a right triangle, a² + b² = c² where c is the hypotenuse."
    },
    {
      question: "What is 15% of 200?",
      options: ["25", "30", "35", "20"],
      correct: 1,
      explanation: "15% of 200 = 0.15 × 200 = 30"
    },
    {
      question: "What is the area of a circle with radius 5?",
      options: ["25π", "10π", "5π", "50π"],
      correct: 0,
      explanation: "Area of circle = π × r² = π × 5² = 25π"
    },
    {
      question: "Solve for x: 2x + 6 = 14",
      options: ["x = 3", "x = 4", "x = 5", "x = 10"],
      correct: 1,
      explanation: "2x + 6 = 14 → 2x = 8 → x = 4"
    },
    {
      question: "What is the derivative of x³?",
      options: ["3x", "3x²", "x²", "2x³"],
      correct: 1,
      explanation: "Using the power rule: d/dx of xⁿ = nxⁿ⁻¹, so d/dx of x³ = 3x²"
    },
    {
      question: "What is the sum of angles in a triangle?",
      options: ["90°", "270°", "180°", "360°"],
      correct: 2,
      explanation: "The sum of all interior angles in any triangle is always 180 degrees."
    },
    {
      question: "What does the median represent?",
      options: [
        "The most common value",
        "The average value",
        "The middle value when sorted",
        "The highest value"
      ],
      correct: 2,
      explanation: "The median is the middle value when data is arranged in order. It is not affected by extreme values."
    }
  ],
  science: [
    {
      question: "What is Newton's Second Law of Motion?",
      options: ["F = mv", "F = ma", "F = m/a", "F = a/m"],
      correct: 1,
      explanation: "Newton's Second Law states that Force = Mass × Acceleration (F = ma)"
    },
    {
      question: "What is the speed of light in a vacuum?",
      options: [
        "3 × 10⁶ m/s",
        "3 × 10⁸ m/s",
        "3 × 10¹⁰ m/s",
        "3 × 10⁴ m/s"
      ],
      correct: 1,
      explanation: "The speed of light in a vacuum is approximately 3 × 10⁸ meters per second (300,000 km/s)"
    },
    {
      question: "What is the powerhouse of the cell?",
      options: ["Nucleus", "Ribosome", "Mitochondria", "Cell Membrane"],
      correct: 2,
      explanation: "Mitochondria produce ATP (energy) for the cell through cellular respiration, earning the nickname 'powerhouse of the cell.'"
    },
    {
      question: "What is the chemical formula for water?",
      options: ["H₂O₂", "HO", "H₂O", "H₃O"],
      correct: 2,
      explanation: "Water consists of 2 hydrogen atoms and 1 oxygen atom: H₂O"
    },
    {
      question: "What is the pH of pure water?",
      options: ["0", "7", "14", "5"],
      correct: 1,
      explanation: "Pure water has a neutral pH of 7. Below 7 is acidic, above 7 is basic/alkaline."
    },
    {
      question: "How many bones are in the adult human body?",
      options: ["186", "196", "206", "216"],
      correct: 2,
      explanation: "The adult human body has 206 bones. Babies are born with around 270-300 bones that fuse as they grow."
    },
    {
      question: "What is the process by which plants make food?",
      options: [
        "Respiration",
        "Photosynthesis",
        "Transpiration",
        "Digestion"
      ],
      correct: 1,
      explanation: "Photosynthesis is the process where plants use sunlight, CO₂, and water to produce glucose and oxygen."
    },
    {
      question: "Which planet is closest to the Sun?",
      options: ["Venus", "Earth", "Mars", "Mercury"],
      correct: 3,
      explanation: "Mercury is the closest planet to the Sun, though Venus is the hottest due to its thick atmosphere."
    }
  ],
  technology: [
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Tech Modern Language",
        "Hyper Transfer Markup Language",
        "Home Tool Markup Language"
      ],
      correct: 0,
      explanation: "HTML stands for HyperText Markup Language. It is the standard language for creating web pages."
    },
    {
      question: "What does CPU stand for?",
      options: [
        "Central Processing Unit",
        "Computer Personal Unit",
        "Central Program Utility",
        "Core Processing Unit"
      ],
      correct: 0,
      explanation: "CPU stands for Central Processing Unit. It is the main processor of a computer, often called the brain."
    },
    {
      question: "How many bits are in one byte?",
      options: ["4", "16", "8", "32"],
      correct: 2,
      explanation: "1 byte = 8 bits. This is a fundamental unit of digital information storage."
    },
    {
      question: "What does CSS stand for?",
      options: [
        "Computer Style Sheets",
        "Cascading Style Sheets",
        "Creative Style System",
        "Core Style Sheets"
      ],
      correct: 1,
      explanation: "CSS stands for Cascading Style Sheets. It controls the visual appearance of HTML elements."
    },
    {
      question: "What is an algorithm?",
      options: [
        "A type of computer",
        "A programming language",
        "Step-by-step instructions to solve a problem",
        "A type of database"
      ],
      correct: 2,
      explanation: "An algorithm is a set of step-by-step instructions designed to solve a specific problem or complete a task."
    },
    {
      question: "Which language is this website built with?",
      options: ["Python", "Java", "HTML CSS JavaScript", "PHP"],
      correct: 2,
      explanation: "PeakMind is built with HTML (structure), CSS (styling), and JavaScript (interactivity) - the three core web technologies!"
    }
  ],
  humanities: [
    {
      question: "In what year did World War II end?",
      options: ["1943", "1944", "1945", "1946"],
      correct: 2,
      explanation: "World War II ended in 1945. Germany surrendered in May 1945 and Japan surrendered in September 1945."
    },
    {
      question: "What is the largest continent by area?",
      options: ["Africa", "Asia", "North America", "Europe"],
      correct: 1,
      explanation: "Asia is the largest continent, covering about 44.6 million km² and containing about 60% of the world's population."
    },
    {
      question: "Who invented the telephone?",
      options: [
        "Thomas Edison",
        "Nikola Tesla",
        "Alexander Graham Bell",
        "Benjamin Franklin"
      ],
      correct: 2,
      explanation: "Alexander Graham Bell is credited with inventing the first practical telephone and patenting it in 1876."
    },
    {
      question: "What is the capital of France?",
      options: ["London", "Berlin", "Rome", "Paris"],
      correct: 3,
      explanation: "Paris is the capital and largest city of France, often called the City of Light."
    },
    {
      question: "Which ancient wonder still exists today?",
      options: [
        "Hanging Gardens of Babylon",
        "Colossus of Rhodes",
        "Great Pyramid of Giza",
        "Lighthouse of Alexandria"
      ],
      correct: 2,
      explanation: "The Great Pyramid of Giza is the only ancient wonder of the world still largely intact today."
    }
  ],
  language: [
    {
      question: "What does 'Bonjour' mean in French?",
      options: ["Goodbye", "Good morning/Hello", "Thank you", "Please"],
      correct: 1,
      explanation: "Bonjour is the French greeting meaning 'Good morning' or 'Hello'. It is used throughout the day."
    },
    {
      question: "How many letters are in the Arabic alphabet?",
      options: ["24", "26", "28", "30"],
      correct: 2,
      explanation: "The Arabic alphabet has 28 letters. Arabic is written from right to left."
    },
    {
      question: "What does 'Gracias' mean in Spanish?",
      options: ["Hello", "Goodbye", "Please", "Thank you"],
      correct: 3,
      explanation: "Gracias is the Spanish word for 'thank you'. De nada means 'you are welcome'."
    },
    {
      question: "Which is the most spoken language in the world by native speakers?",
      options: ["English", "Spanish", "Mandarin Chinese", "Hindi"],
      correct: 2,
      explanation: "Mandarin Chinese has the most native speakers in the world with approximately 920 million speakers."
    }
  ]
};

// ===== ALL QUESTIONS COMBINED =====
let allQuestions = [];
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let correctCount = 0;
let wrongCount = 0;
let selectedSubject = 'all';

function buildAllQuestions() {
  allQuestions = [];
  Object.entries(quizData).forEach(([subject, questions]) => {
    questions.forEach(q => {
      allQuestions.push({ ...q, subject });
    });
  });
}

buildAllQuestions();

// ===== QUIZ FUNCTIONS =====
function initQuiz() {
  const subjectBtns = document.querySelectorAll(
    '.subject-select-btn'
  );

  if (!subjectBtns.length) return;

  subjectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      subjectBtns.forEach(b =>
        b.classList.remove('selected')
      );
      btn.classList.add('selected');
      selectedSubject = btn.dataset.subject;
    });
  });

  const startBtn = document.getElementById(
    'start-quiz-btn'
  );
  if (startBtn) {
    startBtn.addEventListener('click', startQuiz);
  }
}

function startQuiz() {
  const selector = document.getElementById(
    'subject-selector'
  );
  const startBtn = document.getElementById(
    'start-quiz-btn'
  );
  const container = document.getElementById(
    'quiz-container'
  );
  const results = document.getElementById(
    'quiz-results'
  );

  if (!container) return;

  if (selectedSubject === 'all') {
    currentQuestions = shuffleArray([...allQuestions])
      .slice(0, 10);
  } else {
    const filtered = allQuestions.filter(
      q => q.subject === selectedSubject
    );
    currentQuestions = shuffleArray([...filtered])
      .slice(0, Math.min(10, filtered.length));
  }

  currentIndex = 0;
  score = 0;
  correctCount = 0;
  wrongCount = 0;

  if (selector) selector.style.display = 'none';
  if (startBtn) startBtn.style.display = 'none';
  if (results) results.classList.remove('show');
  container.classList.add('active');

  showQuestion();
}

function showQuestion() {
  const q = currentQuestions[currentIndex];
  if (!q) return;

  const total = currentQuestions.length;
  const progress = ((currentIndex) / total) * 100;

  const progressEl = document.getElementById(
    'quiz-progress'
  );
  const numberEl = document.getElementById(
    'question-number'
  );
  const scoreEl = document.getElementById(
    'score-display'
  );
  const subjectEl = document.getElementById(
    'question-subject'
  );
  const textEl = document.getElementById(
    'question-text'
  );
  const optionsEl = document.getElementById(
    'options-grid'
  );
  const explanationEl = document.getElementById(
    'quiz-explanation'
  );
  const nextBtn = document.getElementById('next-btn');

  if (progressEl) progressEl.style.width = progress + '%';
  if (numberEl) {
    numberEl.textContent =
      `Question ${currentIndex + 1} of ${total}`;
  }
  if (scoreEl) scoreEl.textContent = `Score: ${score}`;
  if (subjectEl) {
    subjectEl.textContent =
      q.subject.charAt(0).toUpperCase() + q.subject.slice(1);
  }
  if (textEl) textEl.textContent = q.question;
  if (explanationEl) {
    explanationEl.classList.remove('show');
  }
  if (nextBtn) nextBtn.classList.remove('show');

  if (optionsEl) {
    optionsEl.innerHTML = '';
    q.options.forEach((option, index) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = option;
      btn.addEventListener('click', () => {
        selectAnswer(index, q);
      });
      optionsEl.appendChild(btn);
    });
  }
}

function selectAnswer(selectedIndex, q) {
  const optionBtns = document.querySelectorAll(
    '.option-btn'
  );
  const explanationEl = document.getElementById(
    'quiz-explanation'
  );
  const explanationText = document.getElementById(
    'explanation-text'
  );
  const nextBtn = document.getElementById('next-btn');
  const scoreEl = document.getElementById(
    'score-display'
  );

  optionBtns.forEach(btn => btn.disabled = true);

  const isCorrect = selectedIndex === q.correct;

  optionBtns[selectedIndex].classList.add(
    isCorrect ? 'correct' : 'wrong'
  );

  if (!isCorrect) {
    optionBtns[q.correct].classList.add('correct');
    wrongCount++;
  } else {
    score += 10;
    correctCount++;
  }

  if (explanationEl) {
    explanationEl.classList.add('show');
  }
  if (explanationText) {
    explanationText.textContent = q.explanation;
  }
  if (nextBtn) nextBtn.classList.add('show');
  if (scoreEl) scoreEl.textContent = `Score: ${score}`;
}

function nextQuestion() {
  currentIndex++;

  if (currentIndex >= currentQuestions.length) {
    showResults();
    return;
  }

  showQuestion();
}

function showResults() {
  const container = document.getElementById(
    'quiz-container'
  );
  const results = document.getElementById(
    'quiz-results'
  );

  if (container) container.classList.remove('active');
  if (results) results.classList.add('show');

  const total = currentQuestions.length;
  const accuracy = Math.round(
    (correctCount / total) * 100
  );

  const icons = ['😢', '😐', '🙂', '😊', '🏆'];
  const messages = [
    'Keep studying! You can do better!',
    'Good effort! Review the topics you missed.',
    'Not bad! Keep practicing!',
    'Great job! You know this well!',
    'PERFECT! You are a genius!'
  ];

  const iconIndex = Math.floor((accuracy / 100) * 4);

  const resultIcon = document.getElementById(
    'result-icon'
  );
  const resultScore = document.getElementById(
    'result-score'
  );
  const resultMessage = document.getElementById(
    'result-message'
  );
  const resultSub = document.getElementById(
    'result-sub'
  );
  const correctCountEl = document.getElementById(
    'correct-count'
  );
  const wrongCountEl = document.getElementById(
    'wrong-count'
  );
  const accuracyEl = document.getElementById(
    'accuracy'
  );

  if (resultIcon) resultIcon.textContent = icons[iconIndex];
  if (resultScore) {
    resultScore.textContent = `${score}/${total * 10}`;
  }
  if (resultMessage) {
    resultMessage.textContent = messages[iconIndex];
  }
  if (resultSub) {
    resultSub.textContent =
      `${correctCount} correct out of ${total} questions`;
  }
  if (correctCountEl) {
    correctCountEl.textContent = correctCount;
  }
  if (wrongCountEl) wrongCountEl.textContent = wrongCount;
  if (accuracyEl) accuracyEl.textContent = accuracy + '%';
}

function restartQuiz() {
  const selector = document.getElementById(
    'subject-selector'
  );
  const startBtn = document.getElementById(
    'start-quiz-btn'
  );
  const results = document.getElementById(
    'quiz-results'
  );

  if (selector) selector.style.display = 'grid';
  if (startBtn) startBtn.style.display = 'block';
  if (results) results.classList.remove('show');
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// ===== NEXT BUTTON =====
document.addEventListener('click', (e) => {
  if (e.target.id === 'next-btn') {
    nextQuestion();
  }
});

// ===== FLASHCARD DATA =====
const flashcardDecks = {
  math: [
    { q: "What is the formula for the area of a circle?", a: "A = π × r²" },
    { q: "What is the Pythagorean theorem?", a: "a² + b² = c²" },
    { q: "What is the derivative of x³?", a: "3x²" },
    { q: "What is the integral of x²?", a: "x³/3 + C" },
    { q: "What is the slope formula?", a: "m = (y2-y1)/(x2-x1)" },
    { q: "What is the quadratic formula?", a: "x = (-b ± √(b²-4ac)) / 2a" },
    { q: "Area of a triangle?", a: "½ × base × height" },
    { q: "What is the sum of angles in a triangle?", a: "180 degrees" }
  ],
  science: [
    { q: "What is Newton's Second Law?", a: "F = ma (Force = Mass × Acceleration)" },
    { q: "What is the speed of light?", a: "3 × 10⁸ m/s (300,000 km/s)" },
    { q: "What is photosynthesis equation?", a: "CO₂ + H₂O + Light → Glucose + O₂" },
    { q: "What is the pH of pure water?", a: "pH 7 (neutral)" },
    { q: "What does DNA stand for?", a: "Deoxyribonucleic Acid" },
    { q: "How many bones in the adult body?", a: "206 bones" },
    { q: "What is the atomic number of Carbon?", a: "6" },
    { q: "What is Ohm's Law?", a: "V = I × R (Voltage = Current × Resistance)" }
  ],
  history: [
    { q: "When did World War I start?", a: "1914 (Ended 1918)" },
    { q: "When did World War II end?", a: "1945 (VE Day May 8, VJ Day September 2)" },
    { q: "When did man first land on the Moon?", a: "July 20, 1969 (Neil Armstrong)" },
    { q: "When was the French Revolution?", a: "1789-1799" },
    { q: "Who was the first President of the USA?", a: "George Washington (1789)" },
    { q: "When was the Berlin Wall built?", a: "1961 (Fell in 1989)" },
    { q: "What year did the Cold War end?", a: "1991 (Soviet Union dissolved)" },
    { q: "When was Nelson Mandela freed?", a: "1990 (After 27 years in prison)" }
  ],
  biology: [
    { q: "What is the powerhouse of the cell?", a: "Mitochondria (produces ATP)" },
    { q: "What is the control center of the cell?", a: "Nucleus (contains DNA)" },
    { q: "What does DNA store?", a: "Genetic information/instructions" },
    { q: "How many chromosomes do humans have?", a: "46 chromosomes (23 pairs)" },
    { q: "What is osmosis?", a: "Movement of water from low to high solute concentration" },
    { q: "What is meiosis?", a: "Cell division producing gametes (sex cells) - 4 cells" },
    { q: "What is mitosis?", a: "Cell division producing 2 identical daughter cells" },
    { q: "What is an enzyme?", a: "A biological catalyst that speeds up chemical reactions" }
  ],
  chemistry: [
    { q: "What is the atomic symbol for Gold?", a: "Au (from Latin Aurum)" },
    { q: "What is the atomic symbol for Iron?", a: "Fe (from Latin Ferrum)" },
    { q: "What is an ionic bond?", a: "Bond formed by transfer of electrons between metal and non-metal" },
    { q: "What is a covalent bond?", a: "Bond formed by sharing electrons between non-metals" },
    { q: "What is the pH scale range?", a: "0-14 (0=most acidic, 7=neutral, 14=most basic)" },
    { q: "What is the formula for sulfuric acid?", a: "H₂SO₄" },
    { q: "What is the formula for sodium chloride (salt)?", a: "NaCl" },
    { q: "What is the first element on the periodic table?", a: "Hydrogen (H) - atomic number 1" }
  ],
  physics: [
    { q: "What is the formula for speed?", a: "Speed = Distance / Time (v = d/t)" },
    { q: "What is the unit of force?", a: "Newton (N)" },
    { q: "What is kinetic energy formula?", a: "KE = ½mv²" },
    { q: "What is potential energy formula?", a: "PE = mgh" },
    { q: "What is the unit of electric current?", a: "Ampere (A)" },
    { q: "What is Ohm's Law?", a: "V = IR (Voltage = Current × Resistance)" },
    { q: "What is the speed of sound in air?", a: "343 m/s at room temperature" },
    { q: "What is power formula?", a: "Power = Work / Time (P = W/t)" }
  ]
};

// ===== FLASHCARD FUNCTIONS =====
let currentDeck = 'math';
let currentCardIndex = 0;
let knewCards = 0;
let reviewCards = 0;

function initFlashcards() {
  const flashcard = document.getElementById('flashcard');
  if (!flashcard) return;

  flashcard.addEventListener('click', () => {
    flashcard.classList.toggle('flipped');
  });

  const deckBtns = document.querySelectorAll(
    '.fc-subject-btn'
  );
  deckBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      deckBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentDeck = btn.dataset.deck;
      currentCardIndex = 0;
      loadCard();
      buildDots();
    });
  });

  const knewBtn = document.getElementById('knew-btn');
  const reviewBtn = document.getElementById('review-btn');
  const nextBtn = document.getElementById('next-card-btn');

  if (knewBtn) {
    knewBtn.addEventListener('click', () => {
      knewCards++;
      nextCard();
    });
  }

  if (reviewBtn) {
    reviewBtn.addEventListener('click', () => {
      reviewCards++;
      nextCard();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', nextCard);
  }

  loadCard();
  buildDots();
}

function loadCard() {
  const deck = flashcardDecks[currentDeck] || [];
  if (deck.length === 0) return;

  const card = deck[currentCardIndex];
  const flashcard = document.getElementById('flashcard');
  const questionEl = document.getElementById(
    'card-question'
  );
  const answerEl = document.getElementById('card-answer');

  if (flashcard) flashcard.classList.remove('flipped');
  if (questionEl) questionEl.textContent = card.q;
  if (answerEl) answerEl.textContent = card.a;

  updateDots();
}

function nextCard() {
  const deck = flashcardDecks[currentDeck] || [];
  currentCardIndex = (currentCardIndex + 1) % deck.length;
  loadCard();
}

function buildDots() {
  const dotsEl = document.getElementById('card-dots');
  if (!dotsEl) return;

  const deck = flashcardDecks[currentDeck] || [];
  dotsEl.innerHTML = '';

  deck.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'fc-dot';
    if (i === currentCardIndex) {
      dot.classList.add('current');
    }
    dotsEl.appendChild(dot);
  });
}

function updateDots() {
  const dots = document.querySelectorAll('.fc-dot');
  dots.forEach((dot, i) => {
    dot.classList.remove('current', 'done');
    if (i === currentCardIndex) {
      dot.classList.add('current');
    } else if (i < currentCardIndex) {
      dot.classList.add('done');
    }
  });
}

// ===== NOTES FUNCTIONS =====
let notes = JSON.parse(
  localStorage.getItem('peakmind_notes') || '[]'
);
let activeNoteId = null;

function initNotes() {
  const notesList = document.getElementById('notes-list');
  if (!notesList) return;

  renderNotesList();

  const newNoteBtn = document.getElementById(
    'new-note-btn'
  );
  const saveBtn = document.getElementById('save-note-btn');
  const deleteBtn = document.getElementById(
    'delete-note-btn'
  );
  const toolbarBtns = document.querySelectorAll(
    '.toolbar-btn'
  );

  if (newNoteBtn) {
    newNoteBtn.addEventListener('click', createNewNote);
  }

  if (saveBtn) {
    saveBtn.addEventListener('click', saveCurrentNote);
  }

  if (deleteBtn) {
    deleteBtn.addEventListener('click', deleteCurrentNote);
  }

  toolbarBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const format = btn.dataset.format;
      insertFormat(format);
    });
  });

  if (notes.length > 0) {
    loadNote(notes[0].id);
  } else {
    createNewNote();
  }
}

function createNewNote() {
  const id = Date.now().toString();
  const note = {
    id,
    title: 'New Note',
    content: '',
    date: new Date().toLocaleDateString()
  };

  notes.unshift(note);
  saveNotes();
  renderNotesList();
  loadNote(id);
}

function loadNote(id) {
  const note = notes.find(n => n.id === id);
  if (!note) return;

  activeNoteId = id;
  const titleInput = document.getElementById('note-title');
  const contentInput = document.getElementById(
    'note-content'
  );

  if (titleInput) titleInput.value = note.title;
  if (contentInput) contentInput.value = note.content;

  document.querySelectorAll('.note-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.id === id) {
      item.classList.add('active');
    }
  });
}

function saveCurrentNote() {
  if (!activeNoteId) return;

  const titleInput = document.getElementById('note-title');
  const contentInput = document.getElementById(
    'note-content'
  );
  const saveMsg = document.getElementById('save-msg');

  const note = notes.find(n => n.id === activeNoteId);
  if (note) {
    note.title = titleInput?.value || 'Untitled';
    note.content = contentInput?.value || '';
    note.date = new Date().toLocaleDateString();
  }

  saveNotes();
  renderNotesList();

  if (saveMsg) {
    saveMsg.classList.add('show');
    setTimeout(() => saveMsg.classList.remove('show'), 2000);
  }
}

function deleteCurrentNote() {
  if (!activeNoteId) return;
  if (!confirm('Delete this note?')) return;

  notes = notes.filter(n => n.id !== activeNoteId);
  saveNotes();
  renderNotesList();

  if (notes.length > 0) {
    loadNote(notes[0].id);
  } else {
    createNewNote();
  }
}

function renderNotesList() {
  const notesList = document.getElementById('notes-list');
  if (!notesList) return;

  notesList.innerHTML = '';

  notes.forEach(note => {
    const item = document.createElement('div');
    item.className = 'note-item';
    item.dataset.id = note.id;
    if (note.id === activeNoteId) {
      item.classList.add('active');
    }
    item.innerHTML = `
      <div class="note-item-title">${note.title}</div>
      <div class="note-item-date">${note.date}</div>
    `;
    item.addEventListener('click', () => loadNote(note.id));
    notesList.appendChild(item);
  });
}

function saveNotes() {
  localStorage.setItem(
    'peakmind_notes',
    JSON.stringify(notes)
  );
}

function insertFormat(format) {
  const textarea = document.getElementById('note-content');
  if (!textarea) return;

  const formats = {
    bold: '**Bold Text**',
    heading: '\n## Heading\n',
    list: '\n• Item 1\n• Item 2\n• Item 3\n',
    tip: '\n💡 TIP: Your tip here\n',
    divider: '\n---\n'
  };

  const start = textarea.selectionStart;
  const text = textarea.value;
  const insert = formats[format] || '';

  textarea.value =
    text.slice(0, start) + insert + text.slice(start);
  textarea.focus();
}

// ===== PLANNER FUNCTIONS =====
function initPlanner() {
  const plannerWeek = document.getElementById(
    'planner-week'
  );
  if (!plannerWeek) return;

  const today = new Date();
  const days = [
    'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'
  ];

  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    const dayOfWeek = today.getDay();
    const diff = i - dayOfWeek;
    date.setDate(today.getDate() + diff);

    const isToday = i === dayOfWeek;
    const dayKey = date.toDateString();
    const tasks = JSON.parse(
      localStorage.getItem('tasks_' + dayKey) || '[]'
    );

    const dayEl = document.createElement('div');
    dayEl.className = 'planner-day' + (isToday ? ' today' : '');
    dayEl.innerHTML = `
      <div class="day-header">
        <span class="day-name">${days[i]}</span>
        <span class="day-number">${date.getDate()}</span>
      </div>
      <div class="task-list" id="tasks-${dayKey}"></div>
      <div class="add-task-form">
        <input
          type="text"
          class="add-task-input"
          placeholder="Add task..."
          data-day="${dayKey}"
        />
        <button class="add-task-btn"
          data-day="${dayKey}">+</button>
      </div>
    `;

    plannerWeek.appendChild(dayEl);
    renderTasks(dayKey, tasks);
  }

  plannerWeek.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-task-btn')) {
      const day = e.target.dataset.day;
      const input = plannerWeek.querySelector(
        `.add-task-input[data-day="${day}"]`
      );
      if (input && input.value.trim()) {
        addTask(day, input.value.trim());
        input.value = '';
      }
    }

    if (e.target.classList.contains('task-item') ||
        e.target.closest('.task-item')) {
      const item = e.target.closest('.task-item');
      if (item) {
        item.classList.toggle('completed');
        const day = item.dataset.day;
        const tasks = JSON.parse(
          localStorage.getItem('tasks_' + day) || '[]'
        );
        const id = parseInt(item.dataset.id);
        tasks[id].completed = item.classList.contains(
          'completed'
        );
        localStorage.setItem(
          'tasks_' + day,
          JSON.stringify(tasks)
        );
      }
    }
  });

  plannerWeek.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' &&
        e.target.classList.contains('add-task-input')) {
      const day = e.target.dataset.day;
      if (e.target.value.trim()) {
        addTask(day, e.target.value.trim());
        e.target.value = '';
      }
    }
  });
}

function addTask(day, text) {
  const tasks = JSON.parse(
    localStorage.getItem('tasks_' + day) || '[]'
  );
  tasks.push({ text, completed: false });
  localStorage.setItem('tasks_' + day, JSON.stringify(tasks));
  renderTasks(day, tasks);
}

function renderTasks(day, tasks) {
  const container = document.getElementById('tasks-' + day);
  if (!container) return;

  container.innerHTML = '';
  tasks.forEach((task, i) => {
    const item = document.createElement('div');
    item.className =
      'task-item' + (task.completed ? ' completed' : '');
    item.dataset.day = day;
    item.dataset.id = i;
    item.innerHTML = `
      <div class="task-check"></div>
      ${task.text}
    `;
    container.appendChild(item);
  });
}

// ===== POMODORO TIMER =====
function initTimer() {
  const display = document.getElementById('timer-display');
  if (!display) return;

  let timeLeft = 1500;
  let totalTime = 1500;
  let isRunning = false;
  let interval = null;
  let sessionsDone = 0;
  let minutesStudied = 0;
  let breaksTaken = 0;
  let currentMode = 'focus';

  const startBtn = document.getElementById('start-btn');
  const pauseBtn = document.getElementById('pause-btn');
  const resetBtn = document.getElementById('reset-btn');
  const modeLabel = document.getElementById(
    'timer-mode-label'
  );
  const sessionsDoneEl = document.getElementById(
    'sessions-done'
  );
  const minutesEl = document.getElementById(
    'minutes-studied'
  );
  const breaksEl = document.getElementById('breaks-taken');

  const tips = [
    "💡 Put your phone in another room during focus sessions.",
    "💡 Drink water before you start studying.",
    "💡 During breaks, stand up and stretch.",
    "💡 After 4 sessions take a longer 15-30 minute break.",
    "💡 Review your notes during the break, not social media.",
    "💡 The Pomodoro technique was invented by Francesco Cirillo.",
    "💡 Consistent 25-minute sessions beat marathon study sessions.",
    "💡 Set a clear goal before each Pomodoro session."
  ];

  function updateDisplay() {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    display.textContent =
      `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    const progress = ((totalTime - timeLeft) / totalTime) * 100;
    const timerDisplay = document.querySelector(
      '.timer-display'
    );
    if (timerDisplay) {
      timerDisplay.style.background =
        `conic-gradient(var(--gold) ${progress * 3.6}deg, rgba(26,26,26,0.8) 0deg)`;
    }
  }

  function updateSessions() {
    const dots = document.querySelectorAll('.session-dot');
    dots.forEach((dot, i) => {
      if (i < sessionsDone % 4) {
        dot.classList.add('completed');
      } else {
        dot.classList.remove('completed');
      }
    });

    if (sessionsDoneEl) {
      sessionsDoneEl.textContent = sessionsDone;
    }
    if (minutesEl) {
      minutesEl.textContent = minutesStudied;
    }
    if (breaksEl) breaksEl.textContent = breaksTaken;
  }

  if (startBtn) {
    startBtn.addEventListener('click', () => {
      isRunning = true;
      startBtn.style.display = 'none';
      if (pauseBtn) pauseBtn.style.display = 'inline-flex';

      const tipEl = document.getElementById('study-tip');
      if (tipEl) {
        tipEl.textContent = tips[
          Math.floor(Math.random() * tips.length)
        ];
      }

      interval = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
          clearInterval(interval);
          isRunning = false;

          if (currentMode === 'focus') {
            sessionsDone++;
            minutesStudied += Math.floor(totalTime / 60);
          } else {
            breaksTaken++;
          }

          updateSessions();

          const audio = new Audio(
            'data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU'
          );
          audio.play().catch(() => {});

          alert(currentMode === 'focus'
            ? '✅ Focus session complete! Take a break.'
            : '✅ Break over! Ready to focus again?'
          );

          startBtn.style.display = 'inline-flex';
          if (pauseBtn) pauseBtn.style.display = 'none';
        }
      }, 1000);
    });
  }

  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      clearInterval(interval);
      isRunning = false;
      pauseBtn.style.display = 'none';
      if (startBtn) startBtn.style.display = 'inline-flex';
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      clearInterval(interval);
      isRunning = false;
      timeLeft = totalTime;
      updateDisplay();
      if (startBtn) startBtn.style.display = 'inline-flex';
      if (pauseBtn) pauseBtn.style.display = 'none';
    });
  }

  const modeBtns = document.querySelectorAll('.mode-btn');
  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      clearInterval(interval);
      isRunning = false;

      modeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      timeLeft = parseInt(btn.dataset.time);
      totalTime = timeLeft;
      currentMode = btn.dataset.time === '1500'
        ? 'focus' : 'break';

      if (modeLabel) {
        modeLabel.textContent = btn.dataset.label;
      }

      updateDisplay();
      if (startBtn) startBtn.style.display = 'inline-flex';
      if (pauseBtn) pauseBtn.style.display = 'none';
    });
  });

  updateDisplay();
}

// ===== INITIALIZE ALL TOOLS =====
document.addEventListener('DOMContentLoaded', () => {
  initQuiz();
  initFlashcards();
  initNotes();
  initPlanner();
  initTimer();
});